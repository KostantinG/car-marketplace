Уеб приложение за marketplace на автомобили Audi. 
Потребителят може:
<br>
да вижда всички обяви за коли
<br>
да търси по модел
<br>
да добавя нови автомобили
<br>
да отваря форми за вход и регистрация

Уеб приложението е frontend marketplace за автомобили Audi. Използвам React за компонентите и страниците, react-router-dom за навигацията и json-server като локален backend. С GET заявките взимам обявите за автомобили и потребителите от db.json, а с POST добавям нов автомобил и нови потребители.

State използвам, за да съхранявам променливи данни в компонентите, като например списъка с коли, стойността за търсене и данните от формите.

Fetch използвам за комуникация с локалното API.

В Navbar е добавена нова функционалност (Login and Register fix) – да разпознава дали има влязъл потребител. Проверява дали има потребител в local storage – ако има, Navbar показва, че потребителят е логнат, а ако няма – показва страниците за Login/Register. При logout изтрива потребителя и те връща към страницата за вход.

<img width="1468" height="885" alt="image" src="https://github.com/user-attachments/assets/0bf17024-42d5-408f-8ded-3e5f36b58e59" />

<img width="1470" height="878" alt="image" src="https://github.com/user-attachments/assets/e6b023e5-cb70-44c7-ba4f-0670647c7e99" />

<img width="1470" height="801" alt="image" src="https://github.com/user-attachments/assets/9c11dcc0-6ed8-49e3-9602-394dd8ff6740" />

<img width="1470" height="254" alt="image" src="https://github.com/user-attachments/assets/fd6ff892-38bd-4928-add1-64a75009f3f5" />

<img width="1467" height="799" alt="image" src="https://github.com/user-attachments/assets/a0f8be0b-a861-4cf2-90c2-59cc1138456c" />



