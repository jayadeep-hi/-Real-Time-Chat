COMPANY: CODETECH IT SOLUTIONS

NAME: JAYADEEP LOKAVARAPU

INTERN ID: CT04DZ1341

DOMAIN: WEB DEVELOPMENT

DURATION:4 WEEKS

MENTOR: NEELA SONTOSH

# Real-Time Chat Application

A modern, real-time chat application built with Node.js, Express, Socket.IO, and vanilla JavaScript. This application demonstrates real-time communication using WebSocket technology.

## Features

- **Real-time messaging** using Socket.IO
- **Live user presence** - see who's online in real-time
- **Typing indicators** - know when someone is typing
- **Responsive design** - works on desktop and mobile
- **Modern UI** - beautiful gradient design with smooth animations
- **User management** - join/leave notifications
- **Character counter** - track message length
- **Connection status** - visual connection indicator

## Technology Stack

- **Backend**: Node.js + Express + Socket.IO
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Real-time Communication**: WebSocket via Socket.IO
- **Styling**: Modern CSS with gradients and animations

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. **Clone or download** the project files to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd Real-Time-Chat
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3000 by default.

## Usage

1. **Open your browser** and navigate to `http://localhost:3000`

2. **Enter a username** in the modal that appears

3. **Start chatting!** The application will:
   - Show you as online in the sidebar
   - Display real-time messages from other users
   - Show typing indicators when someone is typing
   - Update the online users list in real-time

## Testing Multi-User Chat

To test the real-time functionality:

1. **Open multiple browser tabs/windows** to `http://localhost:3000`
2. **Enter different usernames** in each tab
3. **Start chatting** - you'll see messages appear in real-time across all tabs

## Project Structure

```
Real-Time-Chat/
├── server.js              # Main server file with Socket.IO setup
├── package.json           # Project dependencies and scripts
├── public/                # Frontend files
│   ├── index.html        # Main HTML file
│   ├── styles.css        # CSS styling
│   └── script.js         # Frontend JavaScript logic
└── README.md             # This file
```

## Key Features Explained

### Real-Time Communication
- Uses Socket.IO for WebSocket connections
- Messages are broadcast to all connected clients instantly
- No page refresh needed for real-time updates

### User Management
- Users can join with custom usernames
- Real-time online user list
- Join/leave notifications
- User avatars with initials

### Typing Indicators
- Shows when someone is typing
- Automatically clears after 1 second of inactivity
- Prevents spam of typing events

### Responsive Design
- Mobile-first approach
- Adapts to different screen sizes
- Touch-friendly interface

## Customization

### Changing Port
Edit `server.js` and modify the PORT variable:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your preferred port
```

### Styling
Modify `public/styles.css` to customize colors, fonts, and layout.

### Adding Features
The modular structure makes it easy to add new features like:
- File sharing
- Emoji support
- Private messaging
- Message history
- User authentication

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, change the port in `server.js` or kill the process using that port.

### Connection Issues
- Ensure the server is running
- Check browser console for errors
- Verify firewall settings

### Dependencies Issues
If you encounter dependency issues:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight and fast
- Efficient WebSocket connections
- Minimal memory usage
- Responsive UI with smooth animations

## Security Features

- XSS protection through HTML escaping
- Input validation and sanitization
- CORS enabled for development
- No sensitive data stored

## Future Enhancements

- User authentication and profiles
- Message persistence with database
- File and image sharing
- Emoji reactions
- Message search functionality
- Dark/light theme toggle
- Push notifications

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## License

This project is open source and available under the MIT License.

## Support

If you have any questions or need help:
1. Check the troubleshooting section above
2. Review the code comments
3. Open an issue on the project repository

---

**Happy Chatting! 🚀**
