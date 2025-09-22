import { Button, Group } from "@mantine/core";
import CustomButton from "../../ui/buttons/CustomButton";

export function AuthButtons() {
    return (
        <Group gap="md">
            <CustomButton
                onclick={() => console.log('asdfsdf')}
                variant="outline"
            >
                Login
            </CustomButton>
            <CustomButton
                onclick={() => console.log('asdfsdf')}
            >
                Register
            </CustomButton>

        </Group>
    );
}
