import { Grid, Paper, Typography, Alert } from "@mui/material";
import { getExpirationStatus } from "../utils/dateUtils";

function SummaryPanel({productos}){
    // Búsqueda y filtrado de los productos
    const expiredProducts = productos.filter(
        (producto) => getExpirationStatus(producto.fechavencimiento) === "expirado"
    );

    const soonProducts = productos.filter(
        (producto) => getExpirationStatus(producto.fechavencimiento) === "pronto"
    );

    const validProducts = productos.filter(
        (producto) => getExpirationStatus(producto.fechavencimiento) === "valido"
    );

    // Pequeño resumen de los productos y sus estados
    return (
        <>
            {soonProducts.length > 0 && (
                <Alert severity="warning" sx={{marginBottom:2}}>
                    Hay {soonProducts.length} producto(s) próximos a vencer en los siguientes 7 días.
                </Alert>
            )}

            {expiredProducts.length > 0 && (
                <Alert severity="error" sx={{marginBottom:2}}>
                    Hay {expiredProducts.length} producto(s) vencidos.
                </Alert>
            )}

            <Grid size={ {xs:12, md:3}}>
                <Paper sx={{padding:2}}>
                    <Typography variant="body2">Vigentes</Typography>
                    <Typography variant="h5" sx={{color:"success.main"}}>{validProducts.length}</Typography>
                </Paper>
            </Grid>

            <Grid size={ {xs:12, md:3}}>
                <Paper sx={{padding:2}}>
                    <Typography variant="body2">Próximos a vencer</Typography>
                    <Typography variant="h5" sx={{color:"warning.main"}}>{soonProducts.length}</Typography>
                </Paper>
            </Grid>

            <Grid size={ {xs:12, md:3}}>
                <Paper sx={{padding:2}}>
                    <Typography variant="body2">Vencidos</Typography>
                    <Typography variant="h5" sx={{color:"error.main"}}>{expiredProducts.length}</Typography>
                </Paper>
            </Grid>
        </>
    );
}

export default SummaryPanel;