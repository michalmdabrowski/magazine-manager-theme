import {Grid} from "@mui/material";
import {ReactNode} from "react";

type Props = {
    children: ReactNode;
}
const UserProfileContainer = ({children}: Props) => {
    return <Grid
        item
        container
        flexDirection={"column"}
        alignItems={"center"}
    >
        <Grid
            item
            container
            flexDirection={"column"}
            alignItems={"center"}
            sx={{
                width: {xs: '90%', sm: '94%', md: '95%', lg: '83%'},
            }}
        >
            {children}
        </Grid>
    </Grid>
}

export default UserProfileContainer;