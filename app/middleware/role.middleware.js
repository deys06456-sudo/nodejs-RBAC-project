const allowRoles = (...allowedRoles) => {

    return (req, res, next) => {
        
        if (!req.user || !req.user.role) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        const currentRole = 
        typeof req.user.role === 'string'
        ? req.user.role
        : req.user.role.name;

        if(
            !currentRole || 
            !allowedRoles 
            .map(role => role.toLowerCase())
            .includes(currentRole.toLowerCase())
        ) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission'
            });
        }

        next();
    };
};

module.exports = { allowRoles };