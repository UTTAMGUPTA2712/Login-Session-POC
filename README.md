# Socket-Io-POC
Demo Practice Session
Project Instructions:
• Timing of the Session: From 10:15 AM to 7:00 PM.
• Project can be submitted at any time before 7:00 PM.
• The session is only valid for interns joined in the month May and June 2023.
• After getting the instructions about the project, you are not supposed to leave your
workstation without submitting your project.
• Project must be submitted in zip file to the following addresses before leaving your
workstation:
To - himanshu.1144@zenmonk.tech
Cc – admin@zenmonk.tech
• All kind of electronic devices (Mobile Phones, Laptops, Tabs etc.) are prohibited to use.
• Keep your mobile phones in the bags and in silent mode.
• Discussions and chit-chats are not allowed with your colleagues during the entire
session.
• In case of any doubts or clarifications, kindly contact your Sr. Technical Lead only.
• Anyone found violating the aforesaid mentioned instructions shall be disqualified.
Note:
1) Any kind of AI tools like Chat Gpt, Bard, github copilot etc. is not allowed to be used.
2) It is advised to use internet like google and other sites only for syntax and semantics
purposes. Logics and algorithms should be self-designed.
Instructions for SET B:
▪ Project should implement signup functionality for new users.
▪ Signed up user should have a option to login using their credentials.
▪ Session should be valid for 60 minutes.
▪ If user doesn't do any kind of activity for more than 60 minutes than session should
expire otherwise session must be active.
▪ After login user should be redirected to dashboard page which will list session logs of
previous sessions.
▪ Session logs should show all the historical info of that particular session like device,
time, Ip address etc.
▪ Concurrently only 1 session should be allowed to login with a credentials other
session should validate it with extra step as mentioned below.
▪ Let's Say user login from a device successfully, we will call it session1.
▪ If user tries to login from second device (When there is session1 already active ) then
we should implement 2 step authentication after successful validation of credentials
in first step.
▪ A screen should be visible with some random 6 digit code e.g.564556 on device 2.
▪ Now a pop up should appear in device 1 ( having session 1 ) with input box.
▪ User will enter that 6 digit code which appeared in device 2.
▪ If the entered code is incorrect then device 2 will login otherwise give them message
of wrong otp.
▪ If code is matched, device should login successfully and that pop up message should
disappear from device 1
▪ Only 2 sessions can exist at a time, if someone try to login from 3rd device give them
a message of already 2 sessions active.