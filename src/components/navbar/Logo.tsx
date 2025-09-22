import { Group, Text, Image } from "@mantine/core";
import { Link } from "react-router-dom";

export function Logo() {
    return (
        <Link to={'/'}>
            <Image src="/logo.jpg" alt="CA Logo" width={40} height={40} />
            <Text fw={700} size="lg" c="dark">
                CA Student Boy
            </Text>
        </Link>
    );
}
