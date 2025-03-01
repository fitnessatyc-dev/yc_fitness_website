import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route } from 'react-router-dom'
import Root, { loader as rootLoader, action as rootAction, } from "../page/root";
// import Contact ,{loader as contactLoader, action as contactAction,}from "../page/contact";
// import EditContact,{action as editAction,} from "../page/edit";
// import { action as destroyAction } from "../page/destroy";
import Index from "../page/index";
import ErrorPage from '../error-page';
import Register from '../page/register';

import Login from '../page/login';
import { AddWater, Addfood, BecomeATrainer, FeedHome, FeedRoot, loader as FeedRootloader, Shop, ShopDetail,ShopRatings, ShopItemDetail, TrainingCenter, UMP1, UMP2, UMP3, UMP4, UMP5, UMP6, UMP7, UMP8, UMP9, UpgradeMemberPlan, Workout, logout, RentHistory, MemberHistory,Search, SearchAll } from '../page/feed';
import { ProfileRoot, MainProfile, ProfileFitness, ProfileShop, OtherProfile, OtherProfileFitness, OtherProfileShop } from '../page/profile';
import { PostDetail } from '../page/post';
import ForgotPassword from '../page/forgotPassword';
import { PrivacyAndTerms } from '../page/privacyAndTerms';
import { MessageList, OneToOneChat } from '../page/message';
import Notifications from '../page/notifications';
// import { Search } from '../page/feed/search';
// import { ShopRatings } from '../page/feed/shopRatings';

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
          path="login"
          element={< Login />}
        />
         <Route
          path="register"
          element={< Register />}
        />
        <Route
          path="forgot-password"
          element={< ForgotPassword />}
        />
        <Route
          path="message/:id"
          element={<OneToOneChat/>}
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
          path="terms_condition"
          element={< PrivacyAndTerms />}
        // loader={contactLoader}
        // action={contactAction}
        />
        <Route
          path="privacy_policy"
          element={< PrivacyAndTerms />}
        // loader={contactLoader}
        // action={contactAction}
        />
        <Route
          path="shop"
          element={<Shop />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="shop/:partnerID/:shopID"
          element={<ShopDetail />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="search"
          element={<Search />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="searchAll"
          element={<SearchAll />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="shopRatings/:partnerID/:shopID"
          element={<ShopRatings />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="rentHistory/:partnerID"
          element={<RentHistory />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="memberHistory/:partnerID"
          element={<MemberHistory />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="shop/:partnerID/:shopID/shop-item-detail/:shopItemID"
          element={<ShopItemDetail />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="training-center"
          element={<TrainingCenter />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path='become-a-trainer'
          element={<BecomeATrainer />}
        />
        <Route
          path='upgrade-member-plan'
          element={<UpgradeMemberPlan />}
        />
        <Route
          path='ump-1'
          element={<UMP1 />}
        />
        <Route
          path='ump-2'
          element={<UMP2 />}
        />
        <Route
          path='ump-3'
          element={<UMP3 />}
        />
        <Route
          path='ump-4'
          element={<UMP4 />}
        />
        <Route
          path='ump-5'
          element={<UMP5 />}
        />
        <Route
          path='ump-6'
          element={<UMP6 />}
        />
        <Route
          path='ump-7'
          element={<UMP7 />}
        />
        <Route
          path='ump-8'
          element={<UMP8 />}
        />
        <Route
          path='ump-9'
          element={<UMP9 />}
        />
        <Route
          path='workout'
          element={<Workout />}
        />
        <Route
          path='add-food'
          element={<Addfood />}
        />
        <Route
          path='add-water'
          element={<AddWater />}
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
    <Route
      path='/profile'
      element={<ProfileRoot />}
      loader={FeedRootloader}
      errorElement={<ErrorPage />}
    >
      <Route errorElement={<ErrorPage />}>
        <Route index element={<MainProfile />} />
        <Route
          path=":userID/:partnerID"
          element={<OtherProfile />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path=":userID/:partnerID/fitness"
          element={<OtherProfileFitness />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path=":userID/:partnerID/shop"
          element={<OtherProfileShop />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />

        <Route
          path="fitness"
          element={<ProfileFitness />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
        <Route
          path="shop"
          element={<ProfileShop />}
          // loader={FeedRootloader}
          // action={rootAction}
          errorElement={<ErrorPage />}
        />
      </Route>
    </Route>
    <Route
      path='/post'
      element={<FeedRoot />}
      errorElement={<ErrorPage />}
    >
      <Route errorElement={<ErrorPage />}>
        <Route index element={<FeedHome />} />
        <Route
          path="post-detail/:postID"
          element={<PostDetail />}
        // loader={FeedRootloader}
        // action={rootAction}
        // errorElement={<ErrorPage />}
        />
      </Route>
    </Route>
    <Route
          path="notifications"
          element={<Notifications />}
        />
    <Route
        path="chat-list"
        element={<MessageList />}
      />
  </>
)
);