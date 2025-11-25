import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import UserCommentsStorage from './UserCommentsStorage.jsx';
import ViewCommentStorage from './ViewCommentStorage.jsx';
import ProfileStorage from './ProfileStorage.jsx';
import DeleteAccount from './DeleteAccount.jsx';
import { BrowserRouter } from 'react-router-dom';  // Keep BrowserRouter here
import UpdateBlog from './UpdateBlog.jsx';
import DeleteBlog from './DeleteBlog.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>  {/* Only use BrowserRouter here */}
    <DeleteBlog>
    <UpdateBlog>
      <DeleteAccount>
        <ProfileStorage>
          <UserCommentsStorage>
            <ViewCommentStorage>
              <App />
            </ViewCommentStorage>
          </UserCommentsStorage>
        </ProfileStorage>
      </DeleteAccount>
      </UpdateBlog>
      </DeleteBlog>
    </BrowserRouter>
  </StrictMode>,
);
