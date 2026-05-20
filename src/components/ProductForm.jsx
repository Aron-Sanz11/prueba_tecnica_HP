import { useEffect, useState } from "react";
import { Box, Button, TextField, Paper, Typography, Alert } from "@mui/material";

// Objeto JSON base del formulario
const initialForm = {
    nombre:'',
    descripcion:'',
    fechavencimiento:'',
    precio:''
}

function ProductForm({onSubmit, selectedProduct, onCancelEdit}){

    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    // Si algun producto es seleccionado rellenamos los datos de las seleción en el formulario
    useEffect(() => {
        if(selectedProduct){
            setForm({
                nombre: selectedProduct.nombre,
                descripcion: selectedProduct.descripcion,
                fechavencimiento: selectedProduct.fechavencimiento,
                precio: selectedProduct.precio,
            });
        }else{
            setForm(initialForm);
        }
    }, [selectedProduct]);
    
    // Vamos llenando el objeto form 
    const handleChange = (event) => {
        const {name, value} = event.target;

        setForm({... form,[name]: value});
    }
    // Validamos lo ingresado con el evento submit
    const validateForm = () => {
        if(!form.nombre.trim()){
            return "El nombre es obligatorio";
        }
        if(!form.precio){
            return "El precio es obligatorio";
        }
        if(isNaN(form.precio) || Number(form.precio) <= 0){
            return "El precio debe de ser válido";
        }
        if(!form.fechavencimiento){
            return "La fecha de expiración es obligatoria";
        }

        const selectedDate = new Date(form.fechavencimiento);
        if(isNaN(selectedDate.getTime())){
            return "La fecha de expiración no es válida";
        }

        return "";
    }

    // Antes de enviar y guardar nuestro formulario lo validamos
    const handleSubmit = (event) => {
        // debugger;
        event.preventDefault();

        const validationError = validateForm();
        if(validationError){
            setError(validationError);
            return;
        }

        const productData = {...form, precio: Number(form.precio)};

        onSubmit(productData);
        setForm(initialForm);
        setError("");
    }

    return (
        <Paper sx={{padding:3, marginBottom:3}}>
            <Typography variant="h6" sx={{marginBottom:2}}>
                {selectedProduct ? "Editar producto" : "Agregar producto"}
            </Typography>

            {error && (
                <Alert severity="error" sx={{marginBottom:2}}>
                    {error}
                </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
                <TextField label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} fullWidth required sx={{marginBottom: 2}}/>
                <TextField label="Descripción" name="descripcion" value={form.descripcion} onChange={handleChange} rows={3} fullWidth sx={{marginBottom:2}}/>
                <TextField label="Fecha de expiración" name="fechavencimiento" type="date" value={form.fechavencimiento} onChange={handleChange} fullWidth required slotProps={{inputLabel:{shrink:true}}} sx={{marginBottom:2}}/>
                <TextField label="Precio" name="precio" type="number" value={form.precio} onChange={handleChange} fullWidth required slotProps={{htmlInput:{min:0, step:"0.01"}}} sx={{marginBottom:2}}/>
                
                <Box sx={{display:"flex", gap:2}}>
                    <Button type="submit" variant="contained">
                        {selectedProduct ? "Guardar cambios" : "Agregar producto"}
                    </Button>

                </Box>

                {selectedProduct && (
                    <Button variant="outline" color="secondary" onClick={onCancelEdit}>
                        Cancelar edición
                    </Button>
                )}
            </Box>
        </Paper>
    )
}
export default ProductForm