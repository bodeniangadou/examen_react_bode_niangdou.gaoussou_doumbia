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

            // 4. RÈGLE DU PROF : Connecter automatiquement l'utilisateur
            // On lui génère un jeton (token) de session factice pour le frontend
            const tokenFactice = `token_session_secure_${newUser.id}_${Date.now()}`;

            // On retire le mot de passe de l'objet renvoyé pour des raisons de sécurité
            delete newUser.password;

            // Réponse de succès attendue par le formulaire React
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
}