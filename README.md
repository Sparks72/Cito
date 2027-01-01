# CITO

**Swift and sure.** Cito sends a whole message, a picture or a small file as short bursts of sound, from one computer to another. One browser page does everything. There is nothing to install.

**VERSION 0.26 – TEST PAGE** · by DJ0CU

### [Open Cito](https://sparks72.github.io/Cito/)

![A picture arriving. Two of eight blocks are missing, and the picture is already there.](picture.jpg)

*A picture arriving: the two red blocks were lost, and the picture can already be seen. One button asks for the missing blocks.*

> **Please note:** this is an experiment. It has been tried from loudspeaker to microphone, in simulations of a radio path, and on 28 December 2026 by radio across a table: a QMX+ on a dummy load sent a full page and a picture to a (tr)uSDX beside it. On 1 January 2027 the same pair did it at the fastest speed, FLASH. It has **not been tried over a real distance yet**. Do not rely on it for anything important.

## New since 0.21

- **ONE TONE** and **ONE TONE FAR**: two speeds for weak signals. Only one tone sounds at a time, always at full strength. *Tested in simulation – reports are welcome!*
- **SHARPEN** makes a small received picture larger and clearer to look at. The received file itself is not changed.
- A signal may now be up to **300 Hz** beside the dial (100 Hz before).
- Everything is on one screen. Microphone, loudspeaker and the sound files are under **SETTINGS**.
- Cito is now also **inside the [HF-9000PH](https://github.com/Sparks72/HF-9000PH)** (version 4.27), for the radios that program controls.

## Try it with one PC

1. Open the page in Google Chrome or Microsoft Edge.
2. Press **START** and allow the microphone.
3. Press **CHECK THIS PC**. You hear three notes and a burst. The PC listens to itself and tells you if it works.
4. Press **SHORT TEXT**, then **SEND**.

With a second PC, tablet or phone on the same page, the message appears there too. Put the two about half a metre apart to begin with.

## The six speeds

| Button | For | One block of a picture takes |
|---|---|---|
| **FLASH** | a strong signal, devices close together | 1.5 s |
| **SWIFT** | a good signal | 2.7 s |
| **SURE** | normal use | 5.2 s |
| **EXTRA SURE** | a weak signal | 15 s |
| **ONE TONE** | a weak signal, and a transmitter at full power | 28 s |
| **ONE TONE FAR** | a signal under the noise | 1 min 50 s |

FLASH needs a signal of about 16 dB, SWIFT 10 dB or less (measured in simulation; between the two radios above FLASH failed at 13 dB and worked at 16.9 dB). Versions before 0.17 cannot read FLASH, and versions before 0.25 cannot read the two ONE TONE speeds.

One burst carries a message of up to about 3,000 letters. A longer text goes out in several blocks by itself. You can read it while it arrives, a missing part is marked, and only that part is asked for again. The page shows how long it will take before you send.

## Pictures and files

- Choose, drop or paste a picture or any small file. Pictures can be made smaller first.
- They are sent in blocks, with a quarter of a second of silence between them. The receiver shows each one: **green** has arrived, **red** has failed, **yellow** has not come yet.
- The picture builds up while it arrives, from coarse to fine. Block 1 holds its name and the coarse picture, so it is sent again after block 3, and in long pictures after every tenth block. If the first one is lost, you still see the picture early.
- **ASK FOR MISSING BLOCKS** sends a short request back. The sender then presses **SEND THE MISSING BLOCKS**, and only those are sent again.
- If the other side cannot hear you, it can simply send everything again. The good blocks are kept and the gaps are filled.

## AUTOMATIC R

In radio, "R" means "received". With this switch **on at both sides**, two stations finish a picture, a file or a text by themselves:

1. The sender puts a short question behind its last block.
2. The other side answers by itself: with a list of the missing blocks, or with **R** when everything is here and the checksum of the whole is right.
3. The sender repeats only what is on the list and asks again, until the R comes.

An unreadable block is not thrown away. It is joined with its repeat, so two copies that cannot be read alone can still give the correct block.

- **STOP** ends it at any time. Without an answer the sender gives up by itself after three more questions.
- Use it between **two** stations. Several stations answering at once would disturb each other.
- With the switch **off**, Cito sends one way, to any number of stations. Nothing is answered automatically.
- The page remembers the switch. Left on, the page can answer by itself after you press START. On the air, keep to the rules for automatic transmissions in your country.
- Both sides need version 0.17 or later.

## With a QMX+

Cito can send through a [QRP Labs QMX+](https://qrp-labs.com/qmxp) with nothing but its USB cable. It needs firmware with SSB (1_02 or later) and Chrome or Edge on a PC.

1. Put the radio on a **dummy load** for the first tests, and set the frequency.
2. Close every other program that uses the radio.
3. Press **CONNECT THE QMX+** and choose the radio. Cito switches it to upper sideband.
4. Set **Drive to the radio**, just above SEND. Start at about 60 % and raise it until you have the power you want. Switch speech compression and CESSB in the radio off.
5. Press **TX ENABLE**, then **SEND**. Power and SWR are shown while it transmits.

- Nothing is transmitted unless **TX ENABLE** is on. It is off each time you connect.
- **STOP**, the Esc key, a high SWR or a pulled cable end the transmission. If the page itself stops, the radio goes back to receive after 5 seconds.
- Disconnecting puts the old mode of the radio back.
- With **AUTOMATIC R** and **TX ENABLE** both on, the radio transmits answers by itself.
- Any SSB receiver can receive Cito: upper sideband, at least 2.7 kHz wide, noise reduction off, and tuned to within about 300 Hz.
- You need an amateur radio licence. Keep to the band plan and the rules of your country.

## If something does not work

| You see | What to do |
|---|---|
| **No sound from …** | The microphone is silent. Is it switched on? Choose another one under SETTINGS. |
| **Listening to the radio …** | Windows offered the radio's sound card as the microphone. Choose your microphone under SETTINGS. |
| **No R came** | Is AUTOMATIC R on at the other side? Can each of the two hear the other? |
| **… does not get through** | The signal is too weak for this speed. Take the one the page names, or move the two closer together. |
| **The port is in use** | Another program or browser tab has the QMX+. Close it and press the button again. |
| **NO POWER: the SWR protection** | The QMX+ has protected itself from a bad load. Check the load or antenna and its plug, then switch the radio off and on. |
| **NO POWER came out** | The sound does not reach the radio. Raise the drive, and check in Windows that the sound output of the QMX+ is not muted and stands at 100. |
| **Press TX ENABLE first** | The QMX+ is connected, but sending is not allowed yet. |
| **TOO LOUD** | Turn the sender down, or move the two further apart. |
| **This device can send, but it cannot hear** | The browser gives no microphone to a page that is not on a secure address. Open Cito from the link above (https). |

The buttons **COPY REPORT** and **SAVE THE LAST 30 SECONDS OF SOUND** (under SETTINGS) help to find out what went wrong.

## Without the internet

Download `index.html`, `Cito_Server.js` and `Start_Cito.bat` into one folder and double-click `Start_Cito.bat` (Windows, needs [Node.js](https://nodejs.org)). Cito then runs at `http://localhost:3310`, on your own computer only.

## Privacy

Everything happens in your browser. Cito sends no text, picture or sound over the internet. The sound itself can of course be heard, and read, by everybody nearby with this page: Cito packs messages to make them shorter, but it does **not** encrypt them.

## How it works

| | |
|---|---|
| Carriers | 48, spaced 50 Hz, about 300 to 2700 Hz; ONE TONE: 16 tones, 150 a second; ONE TONE FAR: 64 tones, 37.5 a second, in the same width |
| Symbol (48 carriers) | 20 ms and 5 ms guard time |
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
