# Login-Session-POC

With Socket io and Redis

## Things left

Cookie not setting when loggin with otp

## Project Instructions:

- Project should implement signup functionality for new users.
- Signed up user should have a option to login using their credentials.
- Session should be valid for 60 minutes.
- If user doesn't do any kind of activity for more than 60 minutes than session should
expire otherwise session must be active.
- After login user should be redirected to dashboard page which will list session logs of
previous sessions.
- Session logs should show all the historical info of that particular session like device,
time, Ip address etc.
- Concurrently only 1 session should be allowed to login with a credentials other
session should validate it with extra step as mentioned below.
- Let's Say user login from a device successfully, we will call it session1.
- If user tries to login from second device (When there is session1 already active ) then
we should implement 2 step authentication after successful validation of credentials
in first step.
- A screen should be visible with some random 6 digit code e.g.564556 on device 2.
- Now a pop up should appear in device 1 ( having session 1 ) with input box.
- User will enter that 6 digit code which appeared in device 2.
- If the entered code is incorrect then device 2 will login otherwise give them message
of wrong otp.
- If code is matched, device should login successfully and that pop up message should
disappear from device 1
- Only 2 sessions can exist at a time, if someone try to login from 3rd device give them
a message of already 2 sessions active.
