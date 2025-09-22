import { MantineProvider } from '@mantine/core'
import Navbar from '../navbar/Navbar';
import '../../global.css';
import Footer from '../footer/Footer';

const HomeWrapper = ({ children }: any) => {
    return (
        <>
            <MantineProvider
                theme={{
                    primaryColor: 'blue',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                }}
            >
                <Navbar />
                {children}
                <Footer />
            </MantineProvider>
        </>
    )
}

export default HomeWrapper;
