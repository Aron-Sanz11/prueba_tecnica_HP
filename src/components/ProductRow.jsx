import { TableRow, TableCell, Button, Chip, Stack} from "@mui/material";
// import { Warning, Error, CheckCircle } from "@mui/icons-material";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { getDaysUntilExpiration, getExpirationStatus } from "../utils/dateUtils";

function ProductRow({producto, onEdit, onDelete}){

    // Validamos las fechas de vencimiento de los productos para darles un estilo dependiendo los tres casos

    const status = getExpirationStatus(producto.fechavencimiento);
    const days = getDaysUntilExpiration(producto.fechavencimiento);

    const getStatusChip = () => {
        if (status === "expirado"){
            return (
                <Chip icon={<ErrorIcon/>} label="Caducado" color="error" size="small"/>
            );
        }

        if (status === "pronto"){
            return (
                <Chip icon={<WarningIcon/>} label={`Caduca en ${days} día(s)`} color="warning" size="small"/>
            );
        }
        
        if (status === "valido"){
            return (
                <Chip icon={<CheckCircleIcon/>} label="Vigente" color="success" size="small"/>
            );
        }

    }

    const getRowColor = () => {
        if(status === "expirado") return "#ffebee";
        if(status === "pronto") return "#fff8e1";
        return "inherit";
    }
    // Devolvemos los registros
    return (
        <TableRow sx={{backgroundColor:getRowColor()}}>
            <TableCell>{producto.nombre}</TableCell>
            <TableCell>{producto.descripcion || "Sin descripción"}</TableCell>
            <TableCell>{producto.fechavencimiento}</TableCell>
            <TableCell>${Number(producto.precio).toFixed(2)}</TableCell>
            <TableCell>{getStatusChip()}</TableCell>
            <TableCell>
                <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small" onClick={() => onEdit(producto)}>
                        Editar
                    </Button>
                    <Button ariant="outlined" color="error" size="small" onClick={() => onDelete(producto.id)}>
                        Eliminar
                    </Button>
                </Stack>
            </TableCell>
        </TableRow>
    );
}

export default ProductRow;