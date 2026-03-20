import User from "../models/User.js";

// Helper function to decode JWT without verification (for development)
const decodeJWT = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            Buffer.from(base64, 'base64')
                .toString('ascii')
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('JWT decode error:', error);
        return null;
    }
};

//Middleware to check if user is authenticated
export const protect = async (req, res, next) => {
    try {
        // First, try to get userId from Clerk middleware (for session-based auth)
        let userId = req.auth?.userId;

        // If not found, try to extract from Authorization header (for Bearer token)
        if (!userId) {
            const authHeader = req.headers.authorization;

            if (authHeader && authHeader.startsWith('Bearer ')) {
                const token = authHeader.substring(7); // Remove 'Bearer ' prefix

                // Decode the JWT token
                const decoded = decodeJWT(token);

                if (!decoded || !decoded.sub) {
                    console.error('Token decode failed or missing sub claim');
                    return res.status(401).json({
                        success: false,
                        message: "Invalid token format. Please login again."
                    });
                }

                userId = decoded.sub; // 'sub' contains the user ID in JWT
                console.log('Token decoded successfully. User ID:', userId);
            }
        }

        if (!userId) {
            console.log('Authentication failed: No userId found');
            return res.status(401).json({
                success: false,
                message: "Not authenticated. Please login to continue."
            });
        }

        // Fetch user from database
        const user = await User.findById(userId);

        if (!user) {
            console.log('User not found in database, creating new user record for:', userId);
            // Create user if doesn't exist (first time login)
            const newUser = await User.create({
                _id: userId,
                username: 'User',
                email: 'user@example.com',
                image: 'https://ui-avatars.com/api/?name=User&background=6366f1&color=fff',
                role: 'user'
            });
            req.user = newUser;
        } else {
            req.user = user;
        }

        req.auth = { userId }; // Also set req.auth for compatibility
        console.log('User authenticated successfully:', req.user._id);
        next();
    } catch (error) {
        console.error('Authentication error:', error);
        return res.status(500).json({
            success: false,
            message: "Authentication error: " + error.message
        });
    }
}