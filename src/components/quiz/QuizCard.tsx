import React, { useState, useEffect } from 'react';
import {
    Title,
    Text,
    Button,
    Group,
    Card,
    Badge,
} from '@mantine/core';
import { Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAnsStore from '../../features/answer/ans.service';
import CustomButton from '../../ui/buttons/CustomButton';




const QuizCard = ({ quiz }: any) => {

    const navigate = useNavigate()
    const store = useAnsStore();
    function startQuiz(quiz: any) {
        store.clear()
        navigate(`/qa/${quiz.id}`)
    }

    return (
        <>
            <Card
                key={quiz.id}
                shadow="md"
                padding="lg"
                radius="md"
                withBorder
                style={{
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                }}
            >
                <Group justify="apart" mb="md">
                    <Badge
                        color={quiz.difficulty === 'Beginner' ? 'green' :
                            quiz.difficulty === 'Intermediate' ? 'yellow' : 'red'}
                        variant="light"
                    >
                        {quiz.difficulty}
                    </Badge>
                    <Badge variant="outline">{quiz.category}</Badge>
                </Group>

                <Title order={3} mb="xs">{quiz.title}</Title>
                <Text size="sm" c="dimmed" mb="md">{quiz.description}</Text>

                <Group justify="apart" mb="md">
                    <Group gap="xs">
                        <Clock size={16} />
                        <Text size="sm">{Math.floor(quiz.timeLimit / 60)} min</Text>
                    </Group>
                    <Text size="sm">{quiz.questions.length} questions</Text>
                </Group>
                <CustomButton
                    onclick={() => startQuiz(quiz)}
                >
                    Start Quiz
                </CustomButton>

            </Card>
        </>
    )
}


export default QuizCard;