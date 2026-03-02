const app = window.webex.teamsApplication;

app.initialize()
  .then(context => {
    console.log('Initialization successful', context);
    const info = document.getElementById('info');
    info.innerHTML = `
      <p>User Name: ${context.user.name}</p>
      <p>Email: ${context.user.email}</p>
      <p>Meeting ID: ${context.meeting?.conferenceId || 'No meeting'}</p>
      <p>Is Moderator: ${context.meeting?.isModerator ? 'Yes' : 'No'}</p>
    `;
  })
  .catch(err => {
    console.error('Initialization failed', err);
    document.getElementById('info').innerHTML = `<p style="color: red;">Initialization failed: ${err.message}</p>`;
  });
