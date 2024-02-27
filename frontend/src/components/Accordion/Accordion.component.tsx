import { Typography, AccordionDetails, AccordionSummary, Accordion } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { ReactNode } from 'react';

interface AccordionComponentPorpsType {
    title: string
    children?: ReactNode
}

export const AccordionComponent = (props: AccordionComponentPorpsType) => {
    const { title, children } = props
    return (
        <Accordion sx={{ width: "500px" }}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel2-content"
                id="panel2-header"
            >
                <Typography>{title}</Typography>
            </AccordionSummary>
            <AccordionDetails>
                {children}
            </AccordionDetails>
        </Accordion>
    );
}