import { useState, useEffect } from "react"
import axios from "axios"
import { TextField } from "@mui/material";
import ErrorModal from "./ErrorModal";
import "../myCss.css"
import "../myCss2.css"

const CreateProduct = ({ product = {}, onEditSuccess }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("0");
  const [image, setImage] = useState("");
  const [providerName, setProviderName] = useState("");
  const [providerPhone, setProviderPhone] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState("")
  const[showError, setShowError] = useState(false)
  const [description, setDescription] = useState("")
 
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await axios.get("http://localhost:8000/api/categories", {
          headers: { apiKey: "12345SECRET" },
        });
        setCategories(res.data);
        setLoadingCategories(false);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!loadingCategories && product.id) {
      setName(product.title || "");
      setPrice(product.price || "0");
      setImage(product.image || "");
      setProviderName(product.providername || "");
      setProviderPhone(product.provider_phone || "");
      setCategoryId(product.category_id ? String(product.category_id) : "");
      setDescription(product.description || "")
    }
  }, [product, loadingCategories]);
  
const validate = () => {
  let isFormValid = true;
  let newErrors={}


  if (!name.trim()) {
    isFormValid=false;
    newErrors.name = "Name is required"
  }
  if (!price || Number(price) <= 0) {
    isFormValid= false;
    newErrors.price = "Price must be greater than 0"
  }
  if (!providerName || providerName.trim().length < 2) {
  newErrors.providerName = "you must enter your name"
  isFormValid = false
  }

  if (!providerPhone || providerPhone.trim().length < 7) {
    newErrors.providerPhone = "Phone number is not valid"
    isFormValid = false
  }

  if (!categoryId) {
    newErrors.categoryId = "select category"
    isFormValid = false
  }
  setErrors(newErrors)
  return isFormValid
}
  const handleSubmit = (e) => {
  e.preventDefault()
  const isFormValid = validate()
  if (!isFormValid) return;

  const newProduct = {
    title: name,
    price: Number(price),
    image: image,
    providername: providerName,
    provider_phone: providerPhone,
    category_id: Number(categoryId),
    description: description,
  }

  if (product.id) {
    axios.put(`http://localhost:8000/api/products/${product.id}`, newProduct, {
      headers: { apiKey: "12345SECRET" },
    })
    .then((res) => {
      console.log("Product updated:", res.data);
      if (onEditSuccess) onEditSuccess();
    })
    .catch((err) => console.error("Error updating product:", err));
    return;
  }

    axios
      .post("http://localhost:8000/api/products", newProduct, {
        headers: { apiKey: "12345SECRET" },
      })
      .then((res) => {
        console.log("Product created:", res.data)
        setName("");
        setPrice("0");
        setImage("");
        setProviderName("");
        setProviderPhone("");
        setCategoryId("");
        setDescription("")
        if (onEditSuccess) onEditSuccess()
      })
      .catch((err) => {
        console.error("Error creating product:", err);
        setErrorMessage("Failed to create product."); 
        setShowError(true);
      })
  }

  return (
    <div className="create-product-container">
      <div className="create-product-card">
    
        <h2>{product.id ? "Edit Product" : "Create Product"}</h2>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            type="text"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
          
          <TextField
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
        
          <TextField
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            error={!!errors.image}
            helperText={errors.image}
          />
          <TextField
            type="text"
            placeholder="Provider Name"
            value={providerName}
            onChange={(e) => setProviderName(e.target.value)}
          />
          {errors.providerName && <p style={{ color: "red" }}>{errors.providerName}</p>}
        
          <TextField
            type="text"
            placeholder="Provider Phone"
            value={providerPhone}
            onChange={(e) => setProviderPhone(e.target.value)}
          />
          {errors.providerPhone && <p style={{ color: "red" }}>{errors.providerPhone}</p>}
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          /> 
          {errors.description && <p style={{ color: "red" }}>{errors.description}</p>} 

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.title} {}
              </option>
            ))}
          </select>
          {errors.categoryId && <p style={{ color: "red" }}>{errors.categoryId}</p>}

          <button type="submit">{product.id ? "Edit Product" : "Add Product"}</button>
        </form>
        <ErrorModal
          open={showError}
          onClose={() => setShowError(false)}
          message={errorMessage}
        />
      </div>
    </div>
  )
  
}

export default CreateProduct
