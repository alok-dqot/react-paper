import { create } from 'zustand';
import { combine } from "zustand/middleware";




interface Answers {
    qaNo: number;
    opt: string;
    quizId: string;
}



const useAnsStore = create(
    combine(
        {
            answers: [] as Answers[]
        },
        (set, get) => (
            {
                add: async ({ qaNo, opt, quizId }: Answers) => {

                    let list = useAnsStore.getState().answers;
                    const ansObj = list.find((l) => l.qaNo == qaNo);
                    if (ansObj) {
                        Object.assign(ansObj, { qaNo, opt, quizId });
                    }
                    else {
                        list.push({ qaNo, opt, quizId });
                    }
                    set((s) => (
                        {
                            ...s.answers,
                            answers: list
                        }
                    ))
                },


                clear: async () => {
                    set(() => ({ answers: [] }))
                }
            }
        )
    )
)


export default useAnsStore;