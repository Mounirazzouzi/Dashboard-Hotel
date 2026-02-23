import React, { useState } from 'react'

function Form({ displayform, onAddRoom }) {

  const [formData, setFormData] = useState({
    type: "",
    number: "",
    price: "",
    capacity: "",
    image: null,
    description: ""
  })

  const [preview, setPreview] = useState(null)

  // handle change
  const handleChange = (e) => {

    const { name, value, files } = e.target

    if (name === "image") {

      const file = files[0]
      setFormData({ ...formData, image: file })

      if (file) {
        setPreview(URL.createObjectURL(file))
      }

    } else {

      setFormData({ ...formData, [name]: value })

    }
  }


  // add room
  const ajouter = () => {

    if (!formData.type || !formData.number) {
      alert("Please fill required fields")
      return
    }

    const newRoom = {
      id: Date.now(),
      ...formData,
      image: preview
    }

    // send to parent
    onAddRoom(newRoom)

    // reset
    setFormData({
      type: "",
      number: "",
      price: "",
      capacity: "",
      image: null,
      description: "",
      status:'Available'
    })

    setPreview(null)

  }


  return (

    <div className={displayform ? "block" : "hidden"}>

      <div className="flex flex-wrap gap-4 w-[450px] p-4 bg-white rounded-lg shadow-lg absolute top-20 left-1/2 -translate-x-1/2">

        <input
          name="type"
          value={formData.type}
          onChange={handleChange}
          type="text"
          placeholder="Room Type"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />

        <input
          name="number"
          value={formData.number}
          onChange={handleChange}
          type="text"
          placeholder="Room Number"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          type="number"
          placeholder="Price"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />

        <input
          name="capacity"
          value={formData.capacity}
          onChange={handleChange}
          type="number"
          placeholder="Capacity"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />

        <input
          name="image"
          onChange={handleChange}
          type="file"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />


        {/* preview */}
        {preview && (
          <img
            src={preview}
            className="w-full h-32 object-cover rounded-lg"
          />
        )}


        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          type="text"
          placeholder="Description"
          className="p-2 border border-gray-300 rounded-lg w-full"
        />


        <button
          onClick={ajouter}
          className="bg-[#e8ba30] text-white px-4 py-2 rounded-lg w-full hover:bg-[#d4a92a]"
        >
          Add Room
        </button>

      </div>

    </div>
  )
}

export default Form