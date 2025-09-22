import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { sampleQuizes } from '../../db/questions';
import QuizInterface from '../../components/quiz/QuizInterface';
import HomeWrapper from '../../components/wrapper/Mainwrapper';

const QuestionAnsPage = () => {
    const params = useParams();
    const [sq, setSq] = useState();
    useEffect(() => {
        const find = sampleQuizes.find((f: any) => f.id == params.id) as any;

        setSq(find)
    }, [params?.id])
    if (!sq) return
    return (
        <HomeWrapper>
            <QuizInterface
                selectedQuiz={sq}
            />
        </HomeWrapper>
    )
}

export default QuestionAnsPage
