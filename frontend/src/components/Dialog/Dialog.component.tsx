import { Dialog, DialogContent, DialogTitle } from '@mui/material'
import React from 'react'
interface DialogComponentPropsType {
  open?: boolean
  onClose?: () => void
  title: string
  children?: React.ReactNode
}
export const DialogComponent = (props: DialogComponentPropsType) => {
  const { open = false, onClose, title, children } = props
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent sx={{ gap: "4px" }}>
        {children}
      </DialogContent>
    </Dialog>
  )
}
