import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Alert} from "@mui/material";
import ProductRow from "./ProductRow";

function ProductList({productos, onEdit, onDelete}){
    if(productos.length === 0){
        return (
            <Alert security="info">
                No hay productos registrados con los filtros actuales.
            </Alert>
        );
    }
    // Armamos la tabla hasta el tableBody, los registros los mandamos a llamar con ProductRow
    return (
        <Paper sx={{padding:2}}>
            <Typography variant="h6" sx={{marginBottom:2}}>
                Listado de productos
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            {/* <TableCell>ID</TableCell> */}
                            <TableCell>Nombre</TableCell>
                            <TableCell>Descripción</TableCell>
                            <TableCell>Vecimiento</TableCell>
                            <TableCell>Precio</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {productos.map((producto) =>(
                            // console.log(producto);
                        // <TableRow key={producto.id}>
                        //     <TableCell>{producto.id}</TableCell>
                        //     <TableCell>{producto.nombre}</TableCell>
                        //     <TableCell>{producto.precio}</TableCell>
                        // </TableRow>
                        <ProductRow key={producto.id} producto={producto} onEdit={onEdit} onDelete={onDelete}/>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    )
}

export default ProductList