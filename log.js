   document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
          
            if(username.trim() === '' || password.trim() === '') {
                alert('Please fill in all fields');
                return;
            }
            
           
            console.log('Login attempt:', { username, password });
            
           
           
        });