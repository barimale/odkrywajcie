import { DeviceContextConsumer, DeviceType } from "../../contexts/DeviceContext";
import Typography from '@material-ui/core/Typography';
import OpenInNewIcon from '@material-ui/icons/OpenInNew';
import { Path as ContactPath } from "../screens/ContactScreen";
import { useHistory } from "react-router-dom";
import Button from "@material-ui/core/Button";

type AskButtonProps = {
    isFirstLineVisible? : boolean;
}

export const AskButton = (props: AskButtonProps) => {
    const history = useHistory();
    
    return(
    <DeviceContextConsumer>
    {context =>
        <div style={{
            paddingRight: '20px',
            display: 'flex', 
            flexDirection: 'column'}}>
            <Typography 
                paragraph={false}
                style={{
                    verticalAlign: 'middle',
                    paddingRight: context === DeviceType.isDesktopOrLaptop ? "20px" : "10px",
                    fontSize: context === DeviceType.isDesktopOrLaptop ? "14px" : "10px"}}>
                <Button
                    className={"pointerOverEffect"}
                    style={{
                        cursor: 'pointer',
                        overflowWrap: 'break-word',
                        wordWrap: 'break-word',
                        color: '#0B3976',
                        textDecorationLine: 'none',
                        fontSize: 'inherit',
                    }}
                    onClick={(event: any)=>{
                        event.stopPropagation();
                        history.push(ContactPath);
                    }}>
                    <OpenInNewIcon 
                    fontSize={context === DeviceType.isDesktopOrLaptop ? 'small' : 'small'}
                    style={{
                        verticalAlign: 'middle',
                        paddingRight: context === DeviceType.isDesktopOrLaptop ? '20px' : '10px',
                    }}/>
                    {'ZAPYTAJ O DOSTĘPNOŚĆ'}
                </Button>
            </Typography>
        </div>
    }
    </DeviceContextConsumer>
    );
}