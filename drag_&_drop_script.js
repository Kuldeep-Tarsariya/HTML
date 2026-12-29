<!DOCTYPE html>
<html>

<head>
    <title>HTML5 Drag and Drop & Geolocation</title>
</head>

<body bgcolor="#F3F7FA">

<center>

    <h1>🌐 HTML5 PRACTICAL</h1>
    <h2>Drag & Drop and Geolocation</h2>
    <hr width="85%">

</center>

<!-- Drag and Drop -->

<table border="1" width="85%" align="center"
       cellpadding="15" cellspacing="0" bgcolor="white">

    <tr bgcolor="#D9EAF7">
        <th colspan="2">
            <h2>🖱️ Drag and Drop Functionality</h2>
        </th>
    </tr>

    <tr>

        <td width="50%" align="center">

            <h3>Drag Items</h3>

            <p>
                <input type="text"
                       value="📚 HTML Book"
                       draggable="true"
                       ondragstart="drag(event)">
            </p>

            <p>
                <input type="text"
                       value="💻 Laptop"
                       draggable="true"
                       ondragstart="drag(event)">
            </p>

            <p>
                <input type="text"
                       value="📝 Notebook"
                       draggable="true"
                       ondragstart="drag(event)">
            </p>

        </td>

        <td width="50%" align="center">

            <h3>🎯 Drop Area</h3>

            <table border="2" cellpadding="30"
                   ondragover="allowDrop(event)"
                   ondrop="drop(event)">

                <tr>
                    <td align="center" id="dropArea">
                        ⬇️<br>
                        <b>DROP HERE</b><br>
                        ⬇️
                    </td>
                </tr>

            </table>

        </td>

    </tr>

</table>

<br><br>

<!-- Geolocation -->

<table border="1" width="85%" align="center"
       cellpadding="15" cellspacing="0" bgcolor="white">

    <tr bgcolor="#D9EAF7">
        <th>
            <h2>📍 Geolocation</h2>
        </th>
    </tr>

    <tr>
        <td align="center">

            <h3>🌍 My Location</h3>

            <p>
                Click the button to find your current location.
            </p>

            <table border="1" cellpadding="12">

                <tr>
                    <th>Information</th>
                    <th>Value</th>
                </tr>

                <tr>
                    <td>Latitude</td>
                    <td id="latitude">Not available</td>
                </tr>

                <tr>
                    <td>Longitude</td>
                    <td id="longitude">Not available</td>
                </tr>

                <tr>
                    <td>Accuracy</td>
                    <td id="accuracy">Not available</td>
                </tr>

            </table>

            <br>

            <input type="button"
                   value="📍 Get My Location"
                   onclick="getLocation()">

            <p id="message"></p>

        </td>
    </tr>

</table>

<script src="script.js"></script>
</body>
</html>