import { Button } from '@mantine/core'
import React from 'react'

const CustomButton = ({ onclick, className, children, variant }: any) => {
    return (
        <>
            <Button
                variant={variant || "gradient"}
                className={className}
                gradient={{ from: 'blue', to: 'cyan' }}
                onClick={onclick}
            >
                {children}
            </Button>
        </>
    )
}

export default CustomButton
