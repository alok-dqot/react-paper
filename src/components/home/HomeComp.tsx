import { Paper, Stack, Title, Tooltip, ActionIcon, ThemeIcon, Container, Group, Text, Grid } from '@mantine/core'
import { spotlight } from '@mantine/spotlight'
import { Settings, Brain, Trophy, BarChart, Badge } from 'lucide-react'
import { sampleQuizes } from '../../db/questions'
import QuizCard from '../quiz/QuizCard'
import { StatsOverview } from '../StatsOverview'



const HomeComp = () => {
    return (
        <>
            <Container size="lg">
                <Stack gap="xl">

                    <StatsOverview />

                    <div>
                        <Title order={2} mb="lg">Available Quizes</Title>
                        <Grid gutter="lg">
                            {sampleQuizes.map(quiz => (
                                <Grid.Col key={quiz.id} span={{ base: 12, md: 6, lg: 4 }}>
                                    <QuizCard
                                        quiz={quiz}
                                    />
                                </Grid.Col>
                            ))}
                        </Grid>
                    </div>



                </Stack>
            </Container>
        </>
    )
}




export default HomeComp;



