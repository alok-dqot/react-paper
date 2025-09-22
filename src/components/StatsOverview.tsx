// components/StatsOverview.tsx
import { Grid, Paper, ThemeIcon, Title, Text } from "@mantine/core";
import { Brain, HelpCircle, Trophy } from "lucide-react";

export function StatsOverview() {
    return (
        <Grid gutter="lg">
            <Grid.Col span={{ base: 12, md: 4 }}>
                <Paper p="lg" withBorder radius="md" ta="center">
                    <ThemeIcon size={50} mb="sm" mx="auto" variant="light" color="blue">
                        <Brain size={30} />
                    </ThemeIcon>
                    <Title order={3}>12</Title>
                    <Text size="sm" c="dimmed">Quizzes Taken</Text>
                </Paper>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 4 }}>
                <Paper p="lg" withBorder radius="md" ta="center">
                    <ThemeIcon size={50} mb="sm" mx="auto" variant="light" color="teal">
                        <HelpCircle size={30} />
                    </ThemeIcon>
                    <Title order={3}>120</Title>
                    <Text size="sm" c="dimmed">Questions Answered</Text>
                </Paper>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 4 }}>
                <Paper p="lg" withBorder radius="md" ta="center">
                    <ThemeIcon size={50} mb="sm" mx="auto" variant="light" color="yellow">
                        <Trophy size={30} />
                    </ThemeIcon>
                    <Title order={3}>85%</Title>
                    <Text size="sm" c="dimmed">Average Score</Text>
                </Paper>
            </Grid.Col>
        </Grid>
    );
}
