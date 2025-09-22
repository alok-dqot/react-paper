import React, { useState, useEffect } from 'react';
import {
    Stack,
    Radio,
    Textarea,

} from '@mantine/core';
import useAnsStore from '../../features/answer/ans.service';
import { useParams } from 'react-router-dom';

const QuestionCard = ({ question }: any) => {
    const store = useAnsStore();
    const currentAnswer = store.answers.find((a) => a.qaNo == question.id)?.opt;

    const params = useParams() as any;


    function handleAnswer(qaNo: number, opt: any) {
        store.add({ qaNo, opt, quizId: params.id });
    }

    switch (question.type) {
        case 'multiple-choice':
            return (
                <Radio.Group
                    value={currentAnswer?.toString()}
                    onChange={(value) => handleAnswer(question.id, value)}
                >
                    <Stack gap="md">
                        {question.options.map((option: any, index: number) => (
                            <Radio
                                key={index}
                                value={index.toString()}
                                label={option}
                                size="md"
                                styles={{
                                    label: { fontSize: '16px' },
                                    radio: { cursor: 'pointer' }
                                }}
                            />
                        ))}
                    </Stack>
                </Radio.Group>
            );

        case 'true-false':
            return (
                <Radio.Group
                    value={currentAnswer?.toString()}
                    onChange={(value) => handleAnswer(question.id, value)}
                >
                    <Stack gap="md">
                        <Radio value="true" label="True" size="md" />
                        <Radio value="false" label="False" size="md" />
                    </Stack>
                </Radio.Group>
            );

        case 'text':
            return (
                <Textarea
                    placeholder="Type your answer here..."
                    value={currentAnswer || ''}
                    onChange={(e) => handleAnswer(question.id, e.target.value)}
                    minRows={3}
                    size="md"
                />
            );

        default:
            return null;
    }

}

export default QuestionCard
