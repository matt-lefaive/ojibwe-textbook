import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';

import './styles/index.css';

import LessonTemplate from './pages/template';
import Home from './pages/home';
import Introduction from './pages/introduction';
import HowToUse from './pages/how-to-use';
import DialectNotes from './pages/dialect-notes';
import DownloadableResources from './pages/downloadable-resources';
import Credits from './pages/credits';
import NotFound from './pages/not-found';

import Lesson1 from './lessons/lesson-1';
import Lesson2 from './lessons/lesson-2';
import Lesson3 from './lessons/lesson-3';
import Lesson4 from './lessons/lesson-4';
import Lesson5 from './lessons/lesson-5';
import Lesson6 from './lessons/lesson-6';
import Lesson7 from './lessons/lesson-7';
import Lesson8 from './lessons/lesson-8';
import Lesson9 from './lessons/lesson-9';
import Lesson10 from './lessons/lesson-10';
import Lesson11 from './lessons/lesson-11';
import Lesson12 from './lessons/lesson-12';
import Lesson13 from './lessons/lesson-13';
import Lesson14 from './lessons/lesson-14';
import Lesson15 from './lessons/lesson-15';
import Lesson16 from './lessons/lesson-16';
import Lesson17 from './lessons/lesson-17';
import Lesson18 from './lessons/lesson-18';
import Lesson19 from './lessons/lesson-19';
import Lesson20 from './lessons/lesson-20';
import Lesson21 from './lessons/lesson-21';
import Lesson22 from './lessons/lesson-22';

//import ReactGA from 'react-ga';
//ReactGA.initialize(process.env.REACT_APP_GA_TRACKING_ID);

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/introduction',
    element: <Introduction />
  },
  {
    path: '/how-to-use',
    element: <HowToUse />
  },
  {
    path: '/dialect-notes',
    element: <DialectNotes />
  },
  {
    path: '/downloadable-resources',
    element: <DownloadableResources />
  },
  {
    path: '/credits',
    element: <Credits />
  },
  {
    path: '/lesson/',
    element: <LessonTemplate />,
    children: [
      {
        path: '1',
        element: <Lesson1 />
      },
      {
        path: '2',
        element: <Lesson2 />
      },
      {
        path: '3',
        element: <Lesson3 />
      },
      {
        path: '4',
        element: <Lesson4 />
      },
      {
        path: '5',
        element: <Lesson5 />
      },
      {
        path: '6',
        element: <Lesson6 />
      },
      {
        path: '7',
        element: <Lesson7 />
      },
      {
        path: '8',
        element: <Lesson8 />
      },
      {
        path: '9',
        element: <Lesson9 />
      },
      {
        path: '10',
        element: <Lesson10 />
      },
      {
        path: '11',
        element: <Lesson11 />
      },
      {
        path: '12',
        element: <Lesson12 />
      },
      {
        path: '13',
        element: <Lesson13 />
      },
      {
        path: '14',
        element: <Lesson14 />
      },
      {
        path: '15',
        element: <Lesson15 />
      },
      {
        path: '16',
        element: <Lesson16 />
      },
      {
        path: '17',
        element: <Lesson17 />
      },
      {
        path: '18',
        element: <Lesson18 />
      },
      {
        path: '19',
        element: <Lesson19 />
      },
      {
        path: '20',
        element: <Lesson20 />
      },
      {
        path: '21',
        element: <Lesson21 />
      },
      {
        path: '22',
        element: <Lesson22 />
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
], {basename: '/ojibwe-textbook'});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
