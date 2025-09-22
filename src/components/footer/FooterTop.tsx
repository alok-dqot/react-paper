import { Group, Stack, Text } from "@mantine/core";
import { Phone, Mail, MessageCircle } from "lucide-react";

export function FooterTop() {
    return (
        <Group justify="space-between" wrap="wrap">
            <Group>
                <Phone size={22} color="red" />
                <Stack gap={2}>
                    <Text fw={600}>Call us</Text>
                    <Text size="sm">+91 99884-83167</Text>
                    <Text size="sm">+91 78886-34515</Text>
                </Stack>
            </Group>

            <Group>
                <Mail size={22} color="red" />
                <Stack gap={2}>
                    <Text fw={600}>Mail us</Text>
                    <Text size="sm">exam@catestseries.org</Text>
                </Stack>
            </Group>

            <Group>
                <MessageCircle size={22} color="red" />
                <Stack gap={2}>
                    <Text fw={600}>Whatsapp us</Text>
                    <Text size="sm">+91 89688 09705</Text>
                </Stack>
            </Group>
        </Group>
    );
}
