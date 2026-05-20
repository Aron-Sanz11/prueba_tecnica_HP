import { Box, TextField, MenuItem, Paper, Typography, FormHelperText } from "@mui/material";

function Filters({ search, setSearch, statusFilter, setStatusFilter}){
    return (
        <Paper sx={{padding:2, marginBottom:3}}>
            <Typography variant="h6" sx={{marginBottom:2}}>
                Filtros
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Puedes buscar productos por nombre y filtrar el listado por estado:
                vigentes, próximos a vencer o vencidos.
            </Typography>
            <Box sx={{display:"flex", gap:2, flexWrap:"wrap"}}>
                <TextField label="Nombre del producto" value={search} onChange={(event)=> setSearch(event.target.value)} sx={{minWidth:250}}/>
                <Box>
                    <TextField select label="Estado del producto" value={statusFilter} onChange={(event)=> setStatusFilter(event.target.value)} sx={{minWidth:250}}>
                        <MenuItem value="todo">Todos</MenuItem>
                        <MenuItem value="valido">Vigentes</MenuItem>
                        <MenuItem value="pronto">Próximos a vencer</MenuItem>
                        <MenuItem value="expirado">Vencidos</MenuItem>
                    </TextField>
                    <FormHelperText>
                        Selecciona uno de los 3 estados disponibles.
                    </FormHelperText>
                </Box>
            </Box>
        </Paper>
    )
}

export default Filters;