import { MantineProvider } from '@mantine/core';
import { Spotlight } from '@mantine/spotlight';
import { Search, Home, BarChart, Bookmark } from "lucide-react";
import '@mantine/core/styles.css';
import HomeComp from './components/home/HomeComp';


const spotlightActions = [
  {
    id: "home",
    label: "Go to Home",
    description: "Return to quiz selection",
    onClick: () => console.log("Navigate to home"),
    leftSection: <Home size={18} />,
  },
  {
    id: "stats",
    label: "View Statistics",
    description: "Check your quiz performance",
    onClick: () => console.log("View stats"),
    leftSection: <BarChart size={18} />,
  },
  {
    id: "bookmarks",
    label: "Bookmarked Quizes",
    description: "Access saved quizes",
    onClick: () => console.log("View bookmarks"),
    leftSection: <Bookmark size={18} />,
  },
];


function QuizApp() {


  return (
    <MantineProvider
      theme={{
        primaryColor: 'blue',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <HomeComp />
      <Spotlight
        actions={spotlightActions}
        searchProps={{
          leftSection: <Search size={20} />,
          placeholder: 'Search quizes, navigate...'
        }}
      />
    </MantineProvider>
  );
}

export default QuizApp;







