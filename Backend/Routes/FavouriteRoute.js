// GET /api/users/:id/favourites
router.get("/:id/favourites", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("favourites");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ favourites: user.favourites ?? [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/users/:id/favourites/:vendorId
router.delete("/:id/favourites/:vendorId", authenticateToken, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      $pull: { favourites: req.params.vendorId }
    });
    res.json({ message: "Removed from favourites" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});