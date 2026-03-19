// TODO: Import the Pet model
const petModel = require("../models/petModel");

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
   //const createPet(req, res) {
  const { name } = req.body; // Parse the name from req.body
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }   // If name is missing, send a 400 response with an error message
  
   const newPet = petModel.create(name);
  res.status(201).json(newPet);
//} // Otherwise, create the pet and send a 201 response
};





module.exports.listPets = (req, res) => {
 //const listPets(req, res) {
  const pets = petModel.list();
  res.status(200).json(pets);
//}
 // Get all pets and send them
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
};
//const getPet(req, res) {
  const id = Number(req.params.id);
  const pet = petModel.find(id);

  if (!pet) {
    return res.status(404).json({ 
      message: "Pet not found" 
    });
  }

  res.status(200).json(pet);




module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
//};
//const updatePet(req, res) {
  //const id = Number(req.params.id);
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }
const id = Number(req.params.id);
  const updatedPet = petModel.update(id, name);
 


  res.status(200).json(updatedPet);
};


module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
//};
//const deletePet(req, res) {
  const id = Number(req.params.id);
  const deletedPet = petModel.destroy(id);

  if (!deletedPet) {
    return res.status(404).json({ message: "Pet not found" });
  }

  res.status(200).json(deletedPet);

};



module.exports = {
  createPet,
  listPets,
  getPet,
  updatePet,
  deletePet,
};







