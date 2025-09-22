import { Card, Title, Text, Box, Button, Center, Container, Divider, Grid, Group, Paper, RingProgress, Stack, ThemeIcon } from "@mantine/core";
import { Trophy, Check, X, RefreshCcw, Home } from "lucide-react";







const ResultCard = () => {
    const percentage = Math.round((score / selectedQuiz.questions.length) * 100);
    const passed = percentage >= 70;

    return (
        <Container size="md">
            <Card shadow="xl" padding="xl" radius="lg" withBorder>
                <Stack align="center" gap="xl">
                    <ThemeIcon
                        size={80}
                        radius="xl"
                        color={passed ? 'green' : 'orange'}
                        variant="light"
                    >
                        {passed ? <Trophy size={40} /> : <Check size={40} />}
                    </ThemeIcon>

                    <Title order={2} ta="center">
                        {passed ? 'Congratulations!' : 'Quiz Complete!'}
                    </Title>

                    <RingProgress
                        size={200}
                        thickness={16}
                        sections={[
                            {
                                value: percentage,
                                color: passed ? 'green' : percentage > 50 ? 'yellow' : 'red'
                            }
                        ]}
                        label={
                            <Center>
                                <Stack gap={0} align="center">
                                    <Text size="xl" fw={700}>{percentage}%</Text>
                                    <Text size="sm" c="dimmed">Score</Text>
                                </Stack>
                            </Center>
                        }
                    />

                    <Grid gutter="xl" style={{ width: '100%' }}>
                        <Grid.Col span={4}>
                            <Paper p="md" ta="center" withBorder>
                                <Text size="lg" fw={700} c="green">{score}</Text>
                                <Text size="sm" c="dimmed">Correct</Text>
                            </Paper>
                        </Grid.Col>
                        <Grid.Col span={4}>
                            <Paper p="md" ta="center" withBorder>
                                <Text size="lg" fw={700} c="red">{selectedQuiz.questions.length - score}</Text>
                                <Text size="sm" c="dimmed">Incorrect</Text>
                            </Paper>
                        </Grid.Col>
                        <Grid.Col span={4}>
                            <Paper p="md" ta="center" withBorder>
                                <Text size="lg" fw={700}>{selectedQuiz.questions.length}</Text>
                                <Text size="sm" c="dimmed">Total</Text>
                            </Paper>
                        </Grid.Col>
                    </Grid>

                    <Divider w="100%" />

                    <Stack gap="md" w="100%">
                        <Title order={4}>Question Review</Title>
                        {selectedQuiz.questions.map((question, index) => {
                            const userAnswer = answers[question.id];
                            let isCorrect = false;

                            if (question.type === 'multiple-choice') {
                                isCorrect = userAnswer === question.correctAnswer;
                            } else if (question.type === 'true-false') {
                                isCorrect = userAnswer === question.correctAnswer;
                            } else if (question.type === 'text') {
                                isCorrect = userAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
                            }

                            return (
                                <Paper key={question.id} p="md" withBorder>
                                    <Group justify="apart" align="flex-start">
                                        <Box style={{ flex: 1 }}>
                                            <Group gap="sm" mb="xs">
                                                <Text fw={600}>Q{index + 1}:</Text>
                                                <ThemeIcon
                                                    size="sm"
                                                    color={isCorrect ? 'green' : 'red'}
                                                    variant="light"
                                                >
                                                    {isCorrect ? <Check size={12} /> : <X size={12} />}
                                                </ThemeIcon>
                                            </Group>
                                            <Text size="sm" mb="xs">{question.question}</Text>
                                            {!isCorrect && (
                                                <Text size="xs" c="dimmed">
                                                    Correct answer: {
                                                        question.type === 'multiple-choice'
                                                            ? question.options[question.correctAnswer]
                                                            : question.correctAnswer?.toString()
                                                    }
                                                </Text>
                                            )}
                                        </Box>
                                    </Group>
                                </Paper>
                            );
                        })}
                    </Stack>

                    <Group gap="md">
                        <Button
                            variant="outline"
                            leftSection={<RefreshCcw size={18} />}
                            onClick={() => startQuiz(selectedQuiz)}
                        >
                            Retake Quiz
                        </Button>
                        <Button
                            leftSection={<Home size={18} />}
                            onClick={resetQuiz}
                        >
                            Back to Home
                        </Button>
                    </Group>
                </Stack>
            </Card>
        </Container>
    );
};



export default ResultCard;