import { Group, ActionIcon } from "@mantine/core";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function SocialIcons() {
    return (
        <Group gap="sm">
            <Facebook size={20} />
            <Twitter size={20} />
            <Instagram size={20} />
            <Youtube size={20} />
        </Group>
    );
}