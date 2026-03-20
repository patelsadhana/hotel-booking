//GET/API/USER

// GET /api/user
export const getUserData = async (req, res) => {
    try {
        const user = req.user;
        res.json({
            success: true,
            role: user.role,
            recentSearchedCities: user.recentSearchedCities,
            username: user.username,
            email: user.email,
            image: user.image
        })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Sync user data from Clerk
export const syncUserData = async (req, res) => {
    try {
        console.log("Sync request received for user:", req.user?._id);
        const { username, email, image } = req.body;
        const user = req.user;

        if (username) user.username = username;
        if (email) user.email = email;
        if (image) user.image = image;

        await user.save();
        res.json({ success: true, message: "User data synced" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
//store user recent search cities
export const storeRecentSeachedCities = async (req, res) => {
    try {
        const { recentSearchedCity } = req.body;
        const user = await req.user;

        if (user.recentSearchedCities.length < 3) {
            user.recentSearchedCities.push(recentSearchedCity)
        } else {
            user.recentSearchedCities.shift();
            user.recentSearchedCities.push(recentSearchedCity)
        }
        await user.save();
        res.json({ success: true, message: "City added" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
};