import { useEffect, useState } from 'react';
import { Container, Typography, Box} from '@mui/material';

import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SummaryPanel from './components/SummaryPanel';
import Filters from './components/Filters';

import { getExpirationStatus } from './utils/dateUtils';

const LOCAL_STORAGE_KEY = "productos";

function App() {

	// Se comienza leyendo LOCAL_STORAGE_KEY
	const [productos, setProductos] = useState(() => {
		const storedProducts = localStorage.getItem(LOCAL_STORAGE_KEY);
		return storedProducts ? JSON.parse(storedProducts) : [];
	});
	// Producto seleccionado
	const [selectedProduct, setSelectedProduct] = useState(null);
	// Filtros: nombre del producto
	const [search, setSearch] = useState("");
	// Filtros: estado del producto
	const [statusFilter, setStatusFilter] = useState("todo");

	// Para cada cambio en productos se actualizada el localStore
	useEffect(() => {
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(productos));
	}, [productos]);

	// Guardar o editar productos
	const handleSaveProduct = (productData) => {
	
		if(selectedProduct){
			const updatedProducts = productos.map((producto) => 
				producto.id === selectedProduct.id 
			? {... producto,... productData} 
			: producto);
			
			
			setProductos(updatedProducts);
			setSelectedProduct(null);
			return;
		}


		// Generamos un id para cada producto
		const newProduct = {
			id: crypto.randomUUID(),
			... productData,
		}

		setProductos([... productos, newProduct]);
	}

	// Para la edición tomamos el producto y lo llevamos al formulario
	const handleEditProduct = (producto) => {
		setSelectedProduct(producto);
		window.scrollTo({top:0, behavior:"smooth"});
	}

	// Para eliminar un producto filtramos el array de objetos
	const handleDeleteProduct = (productoId) => {
		const comfirmDelete = window.confirm(
			"¿Desea eliminar el producto?"
		);

		if(!comfirmDelete) return;

		const filteredProducts = productos.filter(
			(producto) => producto.id !== productoId
		);

		// actualizamos productos
		setProductos(filteredProducts);
	}
	// Solo estamos utilizando dos filtros y los retornamos: por nombre y por estado del producto
	const filteredProducts = productos.filter((producto) => {
		const matchesSearch = producto.nombre.toLowerCase().includes(search.toLocaleLowerCase());

		const productStatus = getExpirationStatus(producto.fechavencimiento);
		const matchesStatus = statusFilter === "todo" || productStatus === statusFilter;

		return matchesSearch && matchesStatus;
	});

	return (
		<>
			<Container maxWidth="lg">
				<Box sx={{paddingY:4}}>
					<Typography variant='h4' component="h1" sx={{marginBottom:1}}>
						Gestión de productos
					</Typography>
					 <Typography variant="body1" color="text.secondary" sx={{ marginBottom: 3 }}>
						Ejercicio técnico de React registro, lectura, edición y eliminar productos. Utilizando Material UI
					</Typography>

					<ProductForm onSubmit={handleSaveProduct} selectedProduct={selectedProduct} onCancelEdit={() => setSelectedProduct(null)}/>
					<SummaryPanel productos={productos}/>
					<Filters search={search} setSearch={setSearch} statusFilter={statusFilter} setStatusFilter={setStatusFilter}/>
					<ProductList productos={filteredProducts} onEdit={handleEditProduct} onDelete={handleDeleteProduct}/>
				</Box>
			</Container>
		</>
	);
}

export default App