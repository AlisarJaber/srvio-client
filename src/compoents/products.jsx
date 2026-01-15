import { useEffect, useState, useContext } from "react";
import axios from "axios";
import CreateProduct from "./CreateProduct";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { Pagination } from "@mui/material";
import { AuthContext } from "../AuthContext";
import { useLocation, Link } from "react-router-dom";
import "../myCss.css"
import "../myCss2.css"

const PAGE_SIZE = 10;
const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editedProduct, setEditedProduct] = useState(null);
  const [refetchData, setRefetchData] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const search = searchParams.get("search") || "";

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await axios.get("http://localhost:8000/api/categories", {
          headers: { apiKey: "12345SECRET" },
        });
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8000/api/products", {
          params: {
            page,
            page_size: PAGE_SIZE,
            ...(selectedCategory && { category: selectedCategory }),
            ...(search && { search }),
          },
          headers: { apiKey: "12345SECRET" },
          withCredentials: true,
        });
        setProducts(res.data.items);
        setTotalPages(res.data.total_pages);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [page, selectedCategory, refetchData, search]);

  const handlePageChange = (event, value) => setPage(value);
  const handleEditClick = (product) => setEditedProduct(product);
  const handleAddClick = () => setEditedProduct({});
  const handleEditSuccess = () => {
    setEditedProduct(null);
    setRefetchData((prev) => !prev);
  }

  const handleDelete = async (id, e) => {
    e.preventDefault(); 
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/products/${id}`, {
        headers: { apiKey: "12345SECRET" },
        withCredentials: true,
      });
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      if (err.response?.status === 401) {
        alert("You are not authorized to delete this product.");
      } else {
        console.error("Error deleting product:", err);
      }
    }
  };

  return (
    <div className="products-page">
      <div className="products-header">
        {user?.role === "admin" && (
          <Link onClick={handleAddClick} className="add-product-btn">
            Add New Product
          </Link>
        )}
        <div className="category-select-wrapper">
          <select
            className="category-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="products-grid">
        {loading && <p>Loading products...</p>}
        {!loading && products.length === 0 && <p>Product not found </p>}

        {!loading &&
          products
            .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
            .map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="product-card">
                  <img src={p.image} alt={p.title} />
                  <h3>{p.title}</h3>
                  <p className="price">₪ {p.price}</p>
                  <p className="provider">
                    {p.providername} <br />
                    {p.provider_phone}
                  </p>

                  {user?.role === "admin" && (
                    <div className="card-actions">
                      <Button
                        onClick={(e) => { e.preventDefault(); handleEditClick(p); }}
                      >
                        Edit
                      </Button>

                      <Button
                        onClick={(e) => handleDelete(p.id, e)}
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </div>
              </Link>
            ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
          sx={{ mt: 4, display: "flex", justifyContent: "center" }}
        />
      )}

      <Modal open={!!editedProduct} onClose={() => setEditedProduct(null)}>
        <Box sx={modalStyle}>
          {editedProduct && (
            <CreateProduct product={editedProduct} onEditSuccess={handleEditSuccess} />
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default Products;