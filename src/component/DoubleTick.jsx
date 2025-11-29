import { TiTick } from "react-icons/ti";
import { useTheme } from "styled-components";

const DoubleTicks = ()=>{

    const theme = useTheme();

    return(
        <div className="d-flex justify-content-center align-items-center">
        <TiTick color={theme.textColor} style={{marginRight:'-11px'}}/>
        <TiTick color={theme.textColor}/>
        </div>
    )
}

export {DoubleTicks}