# CITO

**Swift and sure.** Cito sends a whole message, a picture or a small file as short bursts of sound, from one computer to another. One browser page does everything. There is nothing to install.

**VERSION 0.15 – TEST PAGE** · by DJ0CU

### [Open Cito](https://sparks72.github.io/Cito/)

![A picture arriving. Two of eight blocks are missing, and the picture is already there.](picture.jpg)

*A picture arriving: the two red blocks were lost, and the picture can already be seen. One button asks for the missing blocks.*

> **Please note:** this is an experiment. So far it has been tried from loudspeaker to microphone and in simulations of a radio path. It has **not been tried on the air yet**. Do not rely on it for anything important.

## Try it with one PC

1. Open the page in Google Chrome or Microsoft Edge.
2. Press **START** and allow the microphone.
3. Press **CHECK THIS PC**. You hear three notes and a burst. The PC listens to itself and tells you if it works.
4. Press **SHORT TEXT**, then **SEND**.

With a second PC, tablet or phone on the same page, the message appears there too. Put the two about half a metre apart to begin with.

## The three speeds

| Button | For | One block of a picture takes |
|---|---|---|
| **SWIFT** | a good signal | 2.7 s |
| **SURE** | normal use | 5.2 s |
| **EXTRA SURE** | a weak signal | 15 s |

One burst carries a message of up to about 3,000 letters. A longer text goes out in several blocks by itself. You can read it while it arrives, a missing part is marked, and only that part is asked for again. The page shows how long it will take before you send.

## Pictures and files

- Choose, drop or paste a picture or any small file. Pictures can be made smaller first.
- They are sent in blocks, with a quarter of a second of silence between them. The receiver shows each one: **green** has arrived, **red** has failed, **yellow** has not come yet.
- The picture builds up while it arrives, from coarse to fine. Block 1 holds its name and the coarse picture, so it is sent again after block 3, and in long pictures after every tenth block. If the first one is lost, you still see the picture early.
- **ASK FOR MISSING BLOCKS** sends a short request back. The sender then presses **SEND THE MISSING BLOCKS**, and only those are sent again.
- If the other side cannot hear you, it can simply send everything again. The good blocks are kept and the gaps are filled.

## If something does not work

| You see | What to do |
|---|---|
| **No sound from …** | The microphone is silent. Is it switched on? Choose another one at the bottom of the page. |
| **Listening to the radio …** | Windows offered the radio's sound card as the microphone. Choose your microphone at the bottom of the page. |
| **TOO LOUD** | Turn the sender down, or move the two further apart. |
| **This device can send, but it cannot hear** | The browser gives no microphone to a page that is not on a secure address. Open Cito from the link above (https). |

The buttons **COPY REPORT** and **SAVE THE LAST 30 SECONDS OF SOUND** help to find out what went wrong.

## Without the internet

Download `index.html`, `Cito_Server.js` and `Start_Cito.bat` into one folder and double-click `Start_Cito.bat` (Windows, needs [Node.js](https://nodejs.org)). Cito then runs at `http://localhost:3310`, on your own computer only.

## Privacy

Everything happens in your browser. Cito sends no text, picture or sound over the internet. The sound itself can of course be heard, and read, by everybody nearby with this page: Cito packs messages to make them shorter, but it does **not** encrypt them.

## How it works

| | |
|---|---|
| Carriers | 48, spaced 50 Hz, about 300 to 2700 Hz |
| Symbol | 20 ms and 5 ms guard time |
| Error correction | turbo code, with a 32 bit checksum: a message is shown only when it is correct |
| Repeats | copies of a burst that failed are added together, so two unreadable ones can make a readable one |
| Text | packed with a built-in prediction model for English, German and amateur radio |
| Pictures | progressive JPEG, blocks of about 1,000 bytes |
| Program | C, compiled to WebAssembly, and one HTML page |

## Name

*Cito* is Latin for "swiftly".

## Licence

[MIT](LICENSE), © 2026 DJ0CU. You may use, change and pass on Cito, as long as the licence text stays with it.

## Credits

The page contains the typeface Fira Sans (© The Mozilla Foundation and Telefonica S.A., [SIL Open Font License 1.1](https://openfontlicense.org)).
