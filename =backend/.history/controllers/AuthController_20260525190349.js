import { PrismaClient } from "@prisma/client";

export default class AuthController {
    prisma = new PrismaClient();

    signUp = async (req, res) => {
        const { email, password } = req.body;

        // 1. Validation de base au backend
        if (!email || !password) {
            return res.status(200).json({ 
                status: false, 
                message: "Veuillez fournir un email et un mot de passe." 
            });
        }

        try {
            // 2. Vérifier si l'utilisateur existe déjà dans la table MySQL via Prisma
            // (La table dans ton Prisma s'appelle probablement 'user' au singulier)
            const userExists = await this.prisma.user.findFirst({
                where: {
                    email: email,
                },
            });

            if (userExists) {
                return res.status(200).json({ 
                    status: false, 
                    message: "Cette adresse email est déjà utilisée." 
                });
            }

            // 3. Création du nouvel utilisateur dans la table
            // Les autres champs comme username, tel, Adresse resteront NULL au départ
            const newUser = await this.prisma.user.create({
                data: {
                    email: email,
                    password: password, // Dans un vrai projet, on chiffrerait ici avec bcrypt
                    role: "USER"        // Rôle par défaut
                },
            });

         
            const tokenFactice = `token_session_secure_${newUser.id}_${Date.now()}`;

            delete newUser.password;

            return res.status(200).json({
                status: true,
                message: "Inscription et connexion automatiques réussies !",
                user: newUser,
                token: tokenFactice
            });

        } catch (error) {
            console.error("Erreur lors de l'inscription dans la base de données:", error);
            return res.status(500).json({ 
                status: false, 
                message: "Erreur interne du serveur lors de la création du compte." 
            });
        }
    };
    // Dans src/controllers/AuthController.js (à l'intérieur de ta classe)

signIn = async (req, res) => {
    const { loginStr, password } = req.body;

    // 1. Validation de base
    if (!loginStr || !password) {
        return res.status(200).json({ 
            status: false, 
            message: "Veuillez remplir tous les champs." 
        });
    }

    try {
        // 2. Recherche de l'utilisateur (il peut se connecter soit par email, soit par username)
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: loginStr },
                    { username: loginStr }
                ]
            }
        });

        // 3. Si l'utilisateur n'existe pas
        if (!user) {
            return res.status(200).json({ 
                status: false, 
                message: "Identifiants incorrects (email/username introuvable)." 
            });
        }

        // 4. Vérification du mot de passe
        // (On compare en texte brut comme à l'inscription pour ton TP)
        if (user.password !== password) {
            return res.status(200).json({ 
                status: false, 
                message: "Identifiants incorrects (mot de passe invalide)." 
            });
        }

        // 5. Tout est bon ! On génère le token et on valide la connexion
        const tokenFactice = `token_session_secure_${user.id}_${Date.now()}`;
        
        // Sécurité : on retire le mot de passe avant d'envoyer au frontend
        delete user.password;

        return res.status(200).json({
            status: true,
            message: "Connexion réussie !",
            user: user,
            token: tokenFactice
        });

    } catch (error) {
        console.error("Erreur lors de la connexion dans la base de données:", error);
        return res.status(500).json({ 
            status: false, 
            message: "Erreur interne du serveur lors de la connexion." 
        });
    }
};
}