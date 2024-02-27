import { Box, List, ListItem, ListItemText, Typography } from '@mui/material'

interface ListComponentPorps {
    items: KeyValueObjectType[]
}

export const ListComponent = (props: ListComponentPorps) => {
    const { items } = props
    return (
        <Box width={"100%"} height={"100%"}>
            <List>
                {
                    items?.map((item) =>
                        <ListItem
                            key={item?.created_at}
                            disablePadding
                            secondaryAction={<Typography>
                                {item?.state}
                            </Typography>}>
                            <ListItemText
                                primary={item?.ip_address}
                                secondary={(item?.created_at).toLocaleString()}
                            >
                            </ListItemText>
                        </ListItem>
                    )
                }
            </List>
        </Box>
    )
}
