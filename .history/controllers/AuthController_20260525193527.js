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
    const { username, firstname, lastname, tel, adresse, avatar, password } = req.body; // Récupère l'avatar ici

    try {
        let dataToUpdate = {
            username: username || null,
            firstname: firstname || null,
            lastname: lastname || null,
            tel: tel || null,
            Adresse: adresse || null,
            avatar: avatar || null // On ajoute l'avatar pour Prisma
        };

        if (password && password.trim() !== "") {
            dataToUpdate.password = password;
        }

        const updatedUser = await this.prisma.user.update({
            where: { id: Number(id) },
            data: dataToUpdate
        });

        delete updatedUser.password;

        return res.status(200).json({
            status: true,
            message: "Profil mis à jour avec succès !",
            user: updatedUser
        });

    } catch (error) {
        console.error("Erreur lors de la mise à jour du profil:", error);
        return res.status(500).json({ status: false, message: "Erreur interne du serveur." });
    }
};
motDePasseOublie = async (req, res) => {
    const { email, tel } = req.body;

    try {
        // 1. Vérifier si l'utilisateur existe avec cet email ET ce numéro de téléphone
        const user = await this.prisma.user.findFirst({
            where: {
                email: email,
                tel: tel
            }
        });

        // Si on ne trouve aucun utilisateur avec ce combo
        if (!user) {
            return res.status(404).json({
                status: false,
                message: "Aucun compte trouvé avec cet email et ce numéro de téléphone."
            });
        }

        // 2. Générer un mot de passe temporaire
        const temporaryPassword = "Mali" + Math.floor(1000 + Math.random() * 9000); // Ex: Mali5824

        // 3. Mettre à jour le mot de passe en base de données
        await this.prisma.user.update({
            where: { id: user.id },
            data: { password: temporaryPassword } // Idéalement à hasher si tu hashes tes mots de passe
        });

        // 4. Retourner le mot de passe temporaire au frontend
        return res.status(200).json({
            status: true,
            message: "Identité vérifiée avec succès !",
            temporaryPassword: temporaryPassword
        });

    } catch (error) {
        console.error("Erreur mot de passe oublié:", error);
        return res.status(500).json({ status: false, message: "Erreur interne du serveur." });
    }
};
}