const userModel = require("../model/userModel");

module.exports.createUser = async (req, res) => {
  try {
    const { name, fatherName, email, location } = req.body;
    if (!name || !fatherName || !email || !location) {
      res.status(400).json({ Message: "All fields are required" });
    }
    const user = await userModel.create({
      name,
      fatherName,
      email,
      location,
    });
    res.status(200).json({ Message: "User Created successfully ", user: user });
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

module.exports.getSingleUser = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      res.status(400).json({ Message: "document id is required" });
    }
    const user = await userModel.findById(id);
    res.status(200).json({ User: user });
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

module.exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      res.status(400).json({ Message: "document id is required" });
    }
    const user = await userModel.findOneAndDelete({ _id: id });
    res.status(200).json({ Message: "user deleted successfully", User: user });
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

module.exports.updateUser = async (req, res) => {
  try {
    const { id, name, fatherName, email, location } = req.body;

    if (!id) {
      return res.status(400).json({ error: "User ID is required to update" });
    }

    // 1. Gather all incoming potential fields into an object
    const updateFields = { name, fatherName, email, location };

    // 2. Loop through and delete keys that are undefined (not provided by user)
    Object.keys(updateFields).forEach((key) => {
      if (updateFields[key] === undefined) {
        delete updateFields[key];
      }
    });

    // 3. Optional: If the user provided an ID but no fields to change, stop early
    if (Object.keys(updateFields).length === 0) {
      return res
        .status(400)
        .json({ error: "No valid fields provided for update" });
    }

    // 4. Use findByIdAndUpdate to cleanly accept the 'id' string directly
    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      { $set: updateFields }, // Only contains keys that the user actually passed
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // 5. Send back a clean structured JSON response instead of res.send()
    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

module.exports.deleteAllUser = async (req, res) => {
  try {
    await userModel.deleteMany({});
    res.send("all users are deleted");
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

module.exports.getAllUser = async (req, res) => {
  try {
    const userData = await userModel.find();
    if (userData.length > 0) {
      res.send(userData);
      return;
    }
    res.send("No user Exits");
  } catch (error) {
    console.error("Error in updateUser:", error);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};
