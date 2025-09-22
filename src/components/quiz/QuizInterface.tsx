import { useState } from "react";
import {
    Container, Title, Text, Button, Card, Group, Progress,
    Paper, ActionIcon, Tooltip, ThemeIcon, Transition,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { Brain, Clock, X } from "lucide-react";
import QuestionCard from "../questions/QuestionCard";
import useAnsStore from "../../features/answer/ans.service";
import { useNavigate } from "react-router-dom";

const QuizInterface = ({ selectedQuiz, quizStarted }: any) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    if (!selectedQuiz) return null;

    const currentQuestion = selectedQuiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100;

    const store = useAnsStore();

    const navigate = useNavigate()

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        store.clear()
        navigate('/')
    };

    const openConfirmModal = () => {
        modals.openConfirmModal({
            title: "End Quiz",
            children: <Text size="sm">Are you sure you want to end this quiz? Your progress will be lost.</Text>,
            labels: { confirm: "End Quiz", cancel: "Continue" },
            confirmProps: { color: "red" },
            onConfirm: resetQuiz,
        });
    };

    const nextQuestion = () =>
        setCurrentQuestionIndex((i) => Math.min(i + 1, selectedQuiz.questions.length - 1));

    const prevQuestion = () =>
        setCurrentQuestionIndex((i) => Math.max(i - 1, 0));

    return (
        <Container size="md">
            <Paper shadow="lg" p="xl" radius="lg" withBorder>
                {/* Header */}
                <Group justify="between" mb="xl">
                    <Group gap="sm">
                        <ThemeIcon size="lg" variant="light">
                            <Brain size={20} />
                        </ThemeIcon>
                        <div>
                            <Title order={3}>{selectedQuiz.title}</Title>
                            <Text size="sm" c="dimmed">
                                Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}
                            </Text>
                        </div>
                    </Group>

                    <Group gap="md">
                        <Paper p="sm" withBorder>
                            <Group gap="xs">
                                <Clock size={16} />
                            </Group>
                        </Paper>
                        <Tooltip label="End Quiz">
                            <ActionIcon variant="light" color="red" size="lg" onClick={openConfirmModal}>
                                <X size={18} />
                            </ActionIcon>
                        </Tooltip>
                    </Group>
                </Group>

                <Progress value={progress} mb="xl" size="lg" radius="xl" color="blue" animated />

                <Transition key={currentQuestionIndex} mounted transition="slide-up" duration={300}>
                    {(styles) => (
                        <Card p="xl" radius="md" withBorder style={styles} mb="xl">
                            <Title order={4} mb="lg" c="dark">
                                {currentQuestion.question}
                            </Title>
                            <QuestionCard question={currentQuestion} />
                        </Card>
                    )}
                </Transition>

                <Group justify="between">
                    <Button variant="outline" onClick={prevQuestion} disabled={currentQuestionIndex === 0}>
                        Previous
                    </Button>

                    <Group gap="sm">
                        {selectedQuiz.questions.map((_: any, index: number) => (
                            <ActionIcon
                                key={index}
                                variant={index === currentQuestionIndex ? "filled" : "default"}
                                onClick={() => setCurrentQuestionIndex(index)}
                            >
                                {index + 1}
                            </ActionIcon>
                        ))}
                    </Group>

                    <Button
                        onClick={currentQuestionIndex === selectedQuiz.questions.length - 1 ? resetQuiz : nextQuestion}
                        variant="gradient"
                        gradient={{ from: "blue", to: "cyan" }}
                    >
                        {currentQuestionIndex === selectedQuiz.questions.length - 1 ? "Submit Quiz" : "Next"}
                    </Button>
                </Group>
            </Paper>
        </Container>
    );
};

export default QuizInterface;
