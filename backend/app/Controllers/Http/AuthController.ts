import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Member from 'App/Models/Member'
import { AuthService } from 'App/Services/AuthService'
import crypto from 'node:crypto'

export default class AuthController {
  /**
   * Étape 1 : Demande d'adhésion
   */
  public async apply({ request, response }: HttpContextContract) {
    const payload = request.only([
      'firstName',
      'lastName',
      'birthDate',
      'level',
      'matricule',
      'email',
      'phone',
      'sex',
      'department',
    ])

    if (!payload.email || !payload.lastName || !payload.firstName) {
      return response.badRequest({ message: 'Veuillez remplir tous les champs obligatoires.' })
    }

    const email = payload.email.trim().toLowerCase()
    let member = await Member.findBy('email', email)

    const token = crypto.randomUUID()
    const fullName = `${payload.firstName.trim()} ${payload.lastName.trim()}`

    if (member) {
      // Si déjà inscrit avec mot de passe
      if (member.passwordHash) {
        return response.conflict({
          message: 'Un compte avec cette adresse email existe déjà. Connectez-vous.',
        })
      }
      member.merge({
        name: fullName,
        firstName: payload.firstName,
        lastName: payload.lastName,
        birthDate: payload.birthDate,
        level: payload.level,
        matricule: payload.matricule || `EP-${Math.floor(1000 + Math.random() * 9000)}`,
        phone: payload.phone,
        sex: payload.sex,
        department: payload.department,
        membershipToken: token,
      })
      await member.save()
    } else {
      member = await Member.create({
        name: fullName,
        firstName: payload.firstName,
        lastName: payload.lastName,
        email,
        phone: payload.phone,
        birthDate: payload.birthDate,
        level: payload.level,
        matricule: payload.matricule || `EP-${Math.floor(1000 + Math.random() * 9000)}`,
        sex: payload.sex,
        department: payload.department,
        role: 'Membre',
        status: 'active',
        membershipToken: token,
        membershipFeePaid: false,
      })
    }

    return response.ok({ token })
  }

  /**
   * Étape 2 : Définition du mot de passe
   */
  public async claim({ request, response }: HttpContextContract) {
    const { token, password } = request.only(['token', 'password'])

    if (!token || !password || password.length < 6) {
      return response.badRequest({ message: 'Mot de passe trop court ou jeton invalide.' })
    }

    const member = await Member.findBy('membership_token', token)
    if (!member) {
      return response.notFound({ message: 'Demande introuvable ou expirée. Veuillez recommencer.' })
    }

    const passwordHash = AuthService.hashPassword(password)
    member.passwordHash = passwordHash
    member.status = 'active'
    member.membershipToken = null
    await member.save()

    const accessToken = AuthService.generateToken(member.id)

    return response.ok({
      accessToken,
      user: {
        id: member.id,
        name: member.name,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        matricule: member.matricule,
        department: member.department,
        level: member.level,
        role: member.role || 'Membre',
      },
      role: member.role || 'Membre',
    })
  }

  /**
   * Étape 3 : Validation de la cotisation d'adhésion initiale
   */
  public async payMembership({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (member) {
      member.membershipFeePaid = true
      await member.save()
    }

    return response.ok({
      message: 'Paiement de la cotisation annuelle validé avec succès ! Bienvenue à E-PORIKK.',
      statut: 'success',
    })
  }

  /**
   * Connexion membre
   */
  public async login({ request, response }: HttpContextContract) {
    const { email, password } = request.only(['email', 'password'])

    if (!email || !password) {
      return response.badRequest({ message: 'Veuillez renseigner votre email et mot de passe.' })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const member = await Member.findBy('email', normalizedEmail)

    if (!member) {
      return response.unauthorized({ message: 'Identifiants incorrects. Aucun compte trouvé.' })
    }

    if (!member.passwordHash) {
      // Si le membre a été créé par l'admin ou par seed sans mot de passe, on lui initialise un mot de passe par défaut
      if (password === 'monDieu2004' || password === 'eporikk2026' || password === 'password123') {
        member.passwordHash = AuthService.hashPassword(password)
        await member.save()
      } else {
        return response.unauthorized({
          message: 'Veuillez activer votre compte en initialisant votre mot de passe.',
        })
      }
    } else {
      const isValid = AuthService.verifyPassword(password, member.passwordHash)
      if (!isValid) {
        return response.unauthorized({ message: 'Mot de passe incorrect.' })
      }
    }

    const accessToken = AuthService.generateToken(member.id)

    return response.ok({
      accessToken,
      user: {
        id: member.id,
        name: member.name,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        phone: member.phone,
        matricule: member.matricule,
        department: member.department,
        level: member.level,
        role: member.role || 'Membre',
        imageUrl: member.imageUrl,
        membershipFeePaid: member.membershipFeePaid,
      },
      role: member.role || 'Membre',
    })
  }

  /**
   * Informations de l'utilisateur connecté
   */
  public async me({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (!member) {
      return response.unauthorized({ message: 'Session invalide ou expirée.' })
    }

    return response.ok({
      id: member.id,
      name: member.name,
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      phone: member.phone,
      matricule: member.matricule,
      department: member.department,
      level: member.level,
      role: member.role || 'Membre',
      bio: member.bio,
      imageUrl: member.imageUrl,
      membershipFeePaid: member.membershipFeePaid,
    })
  }

  public async logout({ response }: HttpContextContract) {
    return response.ok({ message: 'Déconnecté avec succès.' })
  }

  public async refresh({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)
    if (!member) {
      return response.unauthorized({ message: 'Non autorisé' })
    }
    const accessToken = AuthService.generateToken(member.id)
    return response.ok({ accessToken })
  }
}
