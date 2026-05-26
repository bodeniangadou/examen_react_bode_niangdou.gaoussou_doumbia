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

signIn = async (req, res) => {
    const { loginStr, password } = req.body;

    if (!loginStr || !password) {
        return res.status(200).json({ 
            status: false, 
            message: "Veuillez remplir tous les champs." 
        });
    }

    try {
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: loginStr },
                    { username: loginStr }
                ]
            }
        });

        if (!user) {
            return res.status(200).json({ 
                status: false, 
                message: "Identifiants incorrects (email/username introuvable)." 
            });
        }

        if (user.password !== password) {
            return res.status(200).json({ 
                status: false, 
                message: "Identifiants incorrects (mot de passe invalide)." 
            });
        }

        const tokenFactice = `token_session_secure_${user.id}_${Date.now()}`;
        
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
updateProfil = async (req, res) => {
    const { id } = req.params;
    
    // On extrait les données envoyées par le formulaire React
    const { username, firstname, lastname, tel, adresse, password } = req.body;

    try {
        // Construction dynamique de l'objet data pour Prisma
        let dataToUpdate = {
            username: username || null,
            firstname: firstname || null,
            lastname: lastname || null,
            tel: tel || null,
            Adresse: adresse || null // Fait la correspondance : variable "adresse" -> colonne "Adresse"
        };

        // Si l'utilisateur change son mot de passe
        if (password && password.trim() !== "") {
            dataToUpdate.password = password;
        }

        // Exécution de la mise à jour dans MySQL via Prisma
        const updatedUser = await this.prisma.user.update({
            where: { 
                id: Number(id) 
            },
            data: dataToUpdate
        });

        // Sécurité : on supprime le mot de passe avant de répondre à React
        delete updatedUser.password;

        return res.status(200).json({
            status: true,
            message: "Profil mis à jour avec succès !",
            user: updatedUser
        });

    } catch (error) {
        console.error("Erreur Prisma lors de la mise à jour du profil:", error);
        return res.status(500).json({ 
            status: false, 
            message: "Erreur interne du serveur lors de la mise à jour." 
        });
    }
};
}