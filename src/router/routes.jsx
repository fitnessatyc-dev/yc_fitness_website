import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route } from 'react-router-dom'
import Root, { loader as rootLoader, action as rootAction, } from "../page/root";
// import Contact ,{loader as contactLoader, action as contactAction,}from "../page/contact";
// import EditContact,{action as editAction,} from "../page/edit";
// import { action as destroyAction } from "../page/destroy";
import Index from "../page/index";
import ErrorPage from '../error-page';
import Register from '../page/register';

import Login from '../page/login';
import { BecomeATrainer, FeedHome, FeedRoot, loader as FeedRootloader, TrainingCenter, logout, } from '../page/feed';

export const router = createBrowserRouter(createRoutesFromElements(
  <>
    <Route
      path="/"
      element={<Root />}
      loader={rootLoader}
      action={rootAction}
      errorElement={<ErrorPage />}
    >
      <Route errorElement={<ErrorPage />}>
        <Route index element={<Index />} />
        <Route
          path="register"
          element={< Register />}
        // loader={contactLoader}
        // action={contactAction}
        />
        <Route
          path="login"
          element={< Login />}
        />
        {/* <Route
        path="bank-info"
        element={< BankInfoPage/>}
        loader={bankInfoLoader}
        action={contactAction}
      /> */}
        {/* <Route
        path="memberplan"
        element={< MemberPlan/>}
        loader={contactLoader}
        action={contactAction}
      /> */}
        {/* <Route
        path="membertype-leave"
        element={< MemberTypeLeave/>}
        loader={contactLoader}
        action={contactAction}
      /> */}
        {/* <Route
        path="contacts/:contactId"
        element={<Contact />}
        loader={contactLoader}
        action={contactAction}
      />
      <Route
        path="contacts/:contactId/edit"
        element={<EditContact />}
        loader={contactLoader}
        action={editAction}
      />
      <Route
        path="contacts/:contactId/destroy"
        action={destroyAction}
      /> */}
      </Route>
    </Route>
    <Route
      path="/app"
      element={<FeedRoot />}
      loader={FeedRootloader}
      // action={rootAction}
      errorElement={<ErrorPage />}
    >
      <Route errorElement={<ErrorPage />}>
        <Route index element={<FeedHome />} />
        <Route
          path="training-center"
          element={<TrainingCenter />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route 
        path='become-a-trainer'
        element={<BecomeATrainer/>}
        />
        <Route
          path="logout"
          // element={<TrainingCenter />}
          loader={logout}
        // action={rootAction}
        // errorElement={<ErrorPage />}
        />
      </Route>
    </Route>
  </>
)
);