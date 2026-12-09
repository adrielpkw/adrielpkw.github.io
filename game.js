/* Mini game + sprites. No dependencies. */
(function () {
  'use strict';
  var PNGS = {"v1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAAEDElEQVR4Xu2cT0gVQRzHVwmKigSjILIErVNI0CUKTTpGl3fr0KHw3MmbUBEWeBOCTh3CDt69hOcyCy8dkqCojGdGkBQU9TCKXsz4pnTZN7Oz39/sW99+PyC+Pzt/9vO+OzvzdjWKCEQHVNrCvu6eeqi6s7D6ZSXIvm7L0hkXSt653t2uzXJlNuqph5AoJrBoiUtiYx+lZIrEuoiJczFb/S4isdPVELEjLrBrx3b9Yyjac2nEBZYNCgShQBAKBKFAEAoEoUAQCgSBBW6FNXAzJPoOrYVVB47t+QN+hq3lxbdOaE0MJ7DsUCAIBYJQIAgFglAgCAWCQPNAhZmMvp25DnYlDB+XlhMrHhyd0q+jF5e8r8pJzN6LRHx/fIV6JVA1Fk/akcoNUR9vZuz1Sbc3Nzmyqf8qmT4SOQaCeB/CBjO2xBNjElJ9Ou3Vtd5TF/X2aROWtf544lCYQJDMCfTFJMzQLEFZx8C09UvDBIJkTuCBvsNg0+0BEwiSOYG++J414ysIV+J965eCCQTxSqCaofdXxhNv3Y2vUOJnRWnQ+s1aOI7PKkThJVCR1MBWXR/7ykrCW6AL1zwuLc3GPN/6m30bIwXHQBDxBGZl7t4Dr6JDI+et24dOnoEJBClMAudrP712Zchr63AwgSBe30jbKNq1kdDXQsTHQIk5VV5I9lUsgYaiJdHQXxnXDyXlKcTHQOkOShKib+IJjCcxLY8nL6fdVBNfyy6e7NWvDyxUE+sJIU8RbBrj0+Gsa2nTRlJ5n/YRggnMEyVrYCHS3xL9T2IU5O+D4+QmMGvKbLjqVO+HTmKwMXAjake6urusMnyp1X5Yizw7fvDfmBhSolgCXWloJSHHSBGBqoMf5u9qR2urK4muTozcztXhzrFLur3Fifv6t3luViiDo1Mih7f4PLBsiCSwyJjk1RpJjC6cFe1u2wtEzuIK1wmoNAJNEqNGEj99fp8qifv3HrKOlRwDQUqTQMPXxhi4a/UVqG4dJhCEAkEoEIQCQSgQhAJBKBCkdPPAOB2v7yQqrB+9kkotEwhSugS67rX2hQkEoUAQCgRpW4HqXhhzP0xI2lZgXpTuLGyov3ykH/ZVZpq4Xn+dX+mnwCXJhtidCa4L63nfmfBr7bcW4+oXIk8hdgjbOuLaiZCgglzwJAJCgSBih7CNxmGk7997V31u3Xa5urTp/eEzFf08a7nQ5JbA0GNRq8hNYLtCgSAUCEKBIBQIQoEgFAhCgSAUCEKBIBQIQoEgFAhCgSAUCEKBIBQIkpvAVlyZy6NNsevCNtSOjF27mumznrh5S5dDyoe8nJBbAtsVCgShQBAKBKFAkNzOwnNPHmbq6tDpYV0OKc+zcIHJJYGKrJNa2z8YS0PI9BEB/gLlNU4l3fyq5QAAAABJRU5ErkJggg==", "v2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAAFLklEQVR4Xu2dTWhdRRTHX0tjoJhSQmNTjCUYuwgpSqGBClbShRDahQ9KXcSFocZFPxaii2xUSrsI2agbdSPSQs0mIKkgiCHU2mIXFQW1Ski0oTS0YirNQmv6ii0zr0PvHe+9M2f+Z26+zg/Key+ZOXPmn/983XvTVCoCxBqodgYtzW33uGNy8udf11j7zBpMibe2gTUkO//V7rGKCPfWdtxyEDAJ6khIwOXgOBeoI9e6GhCKWRdboE2bNns1MTf3h1c57ngo4kAQERBEBASJPgf6zm2+cMdDCXbgUj9xUED6ErQPXAn7P5vQ/WCwA4U6IiCICAgiAoKIgCAiIIgICMJ2EpkafVunsu3AicKUTLlYuNr/ZvgV3fTzg6dYUhAHgrA50BDbYS7s9q//ftVVBUIcCCICgpCHcMiVi5kbZ3LTbG99EexCpTB+Y2WHd3zVN+pdOtLVGNXAb2PvZK62WXNfkXA2IUJS4jf+4yfkc2+cJN3qJDvQF7tzWQIly6j3FBGp8RfW/+AtIoVgB5rVbcuTW//Xnk/nDBQXKZTISHyXE6kOjL6IuFzl+r4LV32XYCjsQzjpjmTnnqoeS+U6Pfbws+2qIlFC4isR1RBWcA/l6A5c6QQ7MGvuW42IA0GCHUglOef5YJ9hXY6nxueC3YHJBcB3i5K3MGQREt8sIAruVZnkQHXM6agez3yE15xQbFwbZF+R83DFT4qXRO33sqAe5cgOVA3Y/+xE7G1InkiUDXGS0Pi2+3z64oLkQAr23s7lNFsU15xHjc89dA3RBFQYUWJdjfGJH0u4UgQ0uI5bivOffEExeGX3wX2F8WNfiTaQ50AhTdQhTCHpqOWEOBCEdD2wCHOpP28/WDZ5c6DZ/1H3e3mwOZAroTLgzJXNgYal5kRDR/W4fsspnoLNgQbuBDmJkRu7A20n+nLh3X7fopq8s2weMcRTRNvG5CVs31dW5ULuNZvhmBWP9JMAiSZgFqqzTRsf0d+6OP6hft3ePRD8C9oq3s+XPtZxnn3h8IMm6TfHEWABQ90TE0pO6NCG7K4Snfr2zZQWN2evFGrT058+83739Qe6/Pydx/Rr65a2wvqG2ze/12939hxJlf9p/Cgpn10HPoNEZF+FVxvwEEYxDpr4apQUynbeYiEOBInuwKnJaTBFXrjzEQeCRHeg4YnPu/XbL7vqr33rNkKpNz+TXm1H7t7S8WZfr78+/j4W3xdxIEhpDjSOOztySKd81kp8bvYXUldMHJs9fR/pL50jRQtHHAgiAoKIgCClzYEGM0cZzOrZ8B7t1x2uvzTEspqjiANBSnPg8N5xneprQ5OplHsffJqo0BzYe/l0ZtftqzGxEQeCiIAgIiCICAgiAoKIgCAiIIgICCICgsAnkYWGzlQKj7anP+9otzIcSt/H5Yacz1sDUAriQBDYgQ+fSfEFehjCCT0fDHEgCOTA+oM56T9/kfeMdNfLw2CqftRqdYdf/nQws4J5UtWAPlwECahIJkB5KmoxQUVLAgvoy79/L+iiLa0tmVWq+1/VX5+fr9/XNdy5Xcus19S0IVXOrlcWMgeCsC+JecPYPMqb50CDrwNt8urZcA5fBfsQ5k4QoYxcZAiDiIAgIiCICAgiAoKIgCAiIIgICCICgoiAICIgiAgIIgKCiIAgIiBIaQIuxv2SMtpkvyKdhf6/DX79Mehnvb3zaV0PqR/zwmppDlypiIAgIiCICAgiAoKw39bMY2YG++taaP1YiANBStkHKkI3tWYPh9YXlij3AfT+67vcJ6rdAAAAAElFTkSuQmCC", "v3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAAEPElEQVR4Xu2bT0gUURzHbdnFiBJZWVFRMSVQopSIutS1giI8d4pOnSI6dujgoWNIp07RqbOEQXXNi9GhPweN8A8mCkn/BC0o13jPXviGnZl97/ub2dn1+wGZHXfev+985/f+zNumJgKxD0pdgVKxe1s6T0nWvi6Ltlk0MyXe7/IvyfaKU8jtFxURFjDouHoQcDeoIyEB68FxcaCOzMUVQKLJpyVQqdRZVVFra6tVXSedny90IAgFBKGAIKnFwGpjW7VI5+eLtwOzPuNwAWmL1ziwEcZ/QXzHg94OJDtQQBAKCEIBQSggCAUEoYAgFBCEAoJQQBAKCCK2GrP05C5YlWRYnV+qmPHpmw9ECnR2ILJykXV82ua0GqMKmJu4o3XovXxbH5/fP5V1XSI5f+OV/n56/Lo+nrn1yOlVp7MDiY13DDR3rLOv18pxZnFCny+8d5P68LGd64f6RiMTovm3lk9Y+U+P2+eu0IEgFBCEAoJ4x8DOfjv27VXoQBBvByZNcAaRVcfTgSBODlSbEQdGxypu4TUzFIMZ1yUFmr+acShmP77Vx8Ejw/rouuHSScCwAnzmkI2Cs4BxxM0kqiUs5rnmH7YaYygWi/rj5y+f9LG9rWfbxYWMgSDiDvTl5cOnTknPXrsYeX2c86SgA0Ey40DjqPzJK5FN+vP6MdhkWehAEKcV6SjMUCY4HqwVYTHQjP9UT6vqbHpfQ3tbj9NYUMyBLl1/rZGsq5gDDVlzomFgdEx/3C1ephxokLy70iRRt0R64ag5cxhT96466WViWbUkIZ4iEQGDj0ocvnPppERxQawTqUfUDVC9rvrzBXagr3skkCjbDGd86wP1wqoBpY52q+z19e9OdQlev7KyqNN3dNjvXHI5+2GZKR3S1839tH8hf3xkyCp/48NCZH1Gvm1ZIrqGBdiBjYKrcIbMCpjP21Url8uZvFd7uhORILMOTIpgzGxqKkBF0YEgFBCEAoJQQBAKCEIBQSggSM3HgS0trboJs7NvIpti5siGH8P/NlXXGDoQhAKCUEAQCghCAUEoIAgFBEl9HBj2zqSrqy+yKXHf/2fqXWQ+kwex9b8gdCAIBQShgCCpx0Az9w0SnAt3d/dblywvz1vnZi4c9l64NyYWSkEHgqTuwGoJOi6r0IEgFBCEAoJAu7MUwS1mYbv0zR7lwv7osLu5uWE1qZBr1ueu6crlrYrSNOcPWP/33VRkgDuR4KZt8IamAirabvgIg1BAEDgGBgnbdmu20rrGsiRioOQjDMfAIJKVqwf4CINQQBAKCEIBQSggCAUEoYAgFBBEfCCdFYKrLgbpgX7DCqiQFqsSfIRBKCAIBQRJTUCJX5e7kkaZ4uuBlVANmXzxzLX9mkvnLugjkj7JziQ1BzYqFBCEAoJQQBAKCJLaVO7ooL3fzxU0fVLQgSCpjAMVvoNaM4ZD05OM8hf1rUV5ZcNT4AAAAABJRU5ErkJggg==", "v4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAAD8UlEQVR4Xu3dX0sVQRgGcI1uxQpMpLBQKwzzPspPEIR1FXQTfoQIuovwOvwI0k3QVXjTJzDpqqB/BHISjEJM8i8E3WjMysA508zuvPO8s2fL53djdHZnZ5/z7szsOSv29igYOHX24ODYftFS7/6xno3Nb73tzaKvW1XtSLfT0HGiqdwT82kPOOV1q6qd2O3cNzmVSoCGCdH8tCfYdL4rJQUcoA3OfeebzgRooJUIBdh+6WoZHDzjbWp9/bvWITqglXj4NlCy48l7RpJWlLTSpO1rYwWCGjcG1q1rY6A7+/7LkHNJqsAcs28usWNkaiVyDARln4W7TTqrS7ECQQwQxABBDBDEAEEMEMQAQWrrwJUXj4uujNw+/FnFbq8l9rhLT2aKQ157MK9yaFYgSK0CLe3KihU67trK19gmkrACQQwQJA4Q+eys6VLOTfR5oDnAl4VH3tnWjkFj03GzcEhroXx/tP3FucNZOOT6/aeirzrFFUidkmdhu54aGhn2Zrr6+pko63NX7xbbx1ZYavvaWIGg5AqUshVmhSoodQyMbV8bKxCUXIGhse+oYQWCkitQSjpruvewVRUvbV8LKxAkqkDzMOLo9GzxJKrL3qFY7qyoDW3f3HH4SB+4FAVo+A6Qcg/ZBNKwfMQBVqlax8UKjXnS9vl5YMOpV2CqxfmXol2nZm6Ubp+78izOwqDGVODSr9+iU5kSbZ0PKxAk+kS6jF3KuOvBbgmNgXb9p7GEMdQqUKtDddDsq1oFWk2rRGt0erb4p2Z4qhVoaXdQU46+qVegW4mxXs3di920ELqXDckRnpFtGRPqcO775lxBhWQL0MeEd2FiXFRpIcNj5/0vtXoO6gwRDjB3RaWQ9AkNGxoDTUcvXrnccY7bW5ul59x/4qT39U/v3pbu5xq75K/kquO7dn/uQiGqrQOPKgYIYoAgeBKR2tneku7iJR3rrL29Hac9aBpgBaJ4CYMYIIgBghggiAGCGCCIAYIYIIgBghggiAGCGCCIAYIYIIgBghggiAGCGCAo+3ciGz/WOro4cHoI7HI59zuPvr7+rMdjBYIYIIgBghggiAGCsK/l2/6OiBV6St8+o/zh4c3SLrdWO/9qw63nb4rtpftN3vH/JpPth4U+3gYvY9o7IHkur5vQ0NrxEgYxQBB8Cbcr+41281qdl7g71mmNeS7VAA3N8QVVR194CYMYIIgBghggiAGCGCCIAYIYIIgBghggiAGCGCCIAYJqC7DOj7KsOo4JfycSw5zIx8/vYzb9y8T4ZPF/yP45P9aqrQL/VwwQxABBDBDEAEHqXyqFLC+3oK6i++fCCgTVsg40Uhe1dg2H7k8N9Qd1p2Y3XXhEwwAAAABJRU5ErkJggg==", "c1": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAADpklEQVR4Xu3cvWsUQRgG8DN+gBBEkjvjkUsIJoK1hTYRCZYGOUICliJ2dv4BIrGwE8FeLCwEUwQ//oDgNVpYW6hF7sIZ7xJEggQEldljILtkZ2fmeWezS55fE8Ld7sw+eWf2a7RSIcgRaOt91EYa/6T3Kam33RE9ZtGdqfDWWh8lj1fc1dlLoiEeQ3tY9IrLGiVoRUIVWIaKy4JW5FBWA2QGD2FXY2MjVptsbm4bv9fv/zR+Xq2etmoHxQoEMUAQAwTlPgdmzW228prjsnhXYBmv/9Igx+J1HVjG679u94exmG4uzXtdVHtXIA0wQBADBDFAEAME5X4deFDq9TOxprPOyrZYgSAGCGKAoGBzYKP/FuyajO639WhHnYlFmR0msAJBwSpQm7xx36mL66+Xjd933d+HJ3ec2nflXIHIk4ui8zk2p6cxqoGvq4OK6lTnjXmUbQ5stFei45m999zpqYxzBVIcAwQxQFDws7A203wQ6+qX1fjvqND7T8MKBDFAEAME5TYHus55+h5Wq5+bNB6q6/6lsAJBThWoFiNON5ejJbxrLfOdSNmoOxDFdcGlcwW6NlAmPsfmVIF5yprzisK5AimuMBX4/tk7p7/NldvXjd9PnsVDYQWCClOBWRVVVKxAEAMEMUBQYeZAacnryM4f6RYGWIGgYBU43TS/301qPb7ldCj63tXWy1dhVkoEC1Cxvbf0eR+bx/5tcAiDglagb2XZCr1/G8ECHDrutOihcvHu06i/n1fMb+suLA4+Hx4+Ff3c3f1tc5zBcAiDGCCIAYIYIIgBghggiAGCGCCIAYK870Tm5i6DTedrYeGascETR096dYgVCPKuwFD0vW5ZsAJBDBDEAEEMEMQAQQwQxABBhbsODG1jox1rYnx8AmqSFQhigCAGCGKAIAYIYoAgBghigCAGCPK6E1ELJ5NLy/T/J5Pm/NJDY1f1aisp7TePrHal34XYLgZN8gpQ2dtgEdbpIXzDUziEQQwQ5D2Ey+rvpxdR1/W/IkCG76Efwmh4ittCZgN9ItFro0dHq7Fvb231gxRt2hrp5Fl9Z+dX1D561k0SmwMl/pp5keyrWICHFQMEMUAQAwQxQBADBDFAEAMEMUAQAwQxQBADBAV7Hhjq6Yst/fQlNFYgiAGCGCBI7Im0lvaKs3a25tXV3vdetB26vSb5MFURP4ns18GDfm8sHdpe4gGmmZqaSf3MRFcgun0onANB4nNgGt9hrIcfuj0V1H8WM+U5cfXsPgAAAABJRU5ErkJggg==", "c2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAACw0lEQVR4Xu3dP2vUYBzA8av4Cvy7VHA45BArDh2dRPpKOrk46CC+AHHQxaHTDc6uOogUp44dioKIOAh2qVIFwVUlJxGbu0uuz/eX5Dn4fiaHJvfka/JcnjNXVwYZOXtq9feXeydqR3Tu4a/B12/7K7kMu360amRAyICQASEDQgaEDAhlcz9VKu4F644pp3vAQljApgPPTdRfREjAyQri8HNujepXNKcvhER0DoQMCBkQOgm3/+fg+8+oXSG7b96j7Y/LMxAyIGRAyICQASEDQgaEDAgZEApbiVRd+7ADh5ZmPDiTtmEiz0DIgJABodbmwKr99ZsLDXV1d7v255r283Jnb6HXieIZCBkQMiBkQMiAUGfvwk3vrotq2o8rkSXjJQwZEGptDty7dB0OLY3/LrxkWjsD53n67EWria6Mhq3uv8o5EDIgZEDIgJABoZBnpAupD5nfefAIHcLj+3eTto96yDzsNiZlQKnRq1JeO4qXMGRAyIDQ1BwYNS91qcsxV+fbI+/CxUAubo2Tjv35Rj+fvjSZ9+nM7e3XTZvO9GPryZGIXsKQASEDQgaEDAgZEDIgFPZhQqrz48upm04cbL5D21OegZABIQNCvc+BUzZu1B/Sq7Q1bFs8AyEDQgaEDAgZEDIgZEDIgJABofxWIpmtNJp4BkIGhAwI9T4H9v2JMuUZCBkQMiBkQMiAkAEhA0JT3xMpH5d9+7Hb38fclnlPqK5fHR3rJdeGf3+++ojv1BnY53cucjerjZcwZEAobC1czhFVqU/9lz7d2pz8MWo/pag5PizgrAm2y+9vLKKcwyLH5SUMGRAyIGRAyICQAaGZtzHF2/3acFT7PwxWLdMSMPL45t4HLlOQFFHH5yUMha5ECpF3+dH+H1vUGRj2e2PKeFFrzFK5xm5jvxERvYQhA0IGhAwIGRAyIGRAyICQAaE/YXebN/+U04oAAAAASUVORK5CYII=", "c3": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAACuUlEQVR4Xu3dMWsUQRxA8YuksgwaTIhwrUGs8gnENNqmshQEEUsLqxSpLS0ELS0s/AZKsLKyEtE2YCAhStJZCcpCIuFyE3fm/Wczwfdrk9ube5m92dvbJTOjBlyeW/p9f/lN1khefFkbfd/fnsl6UAUXKmzzv2JAyICQASEDQgaEZuHj/+oORaK21Rd5zqhDoJDjqJLjuLMWdRzpLgwZEDIgFLaItGpr/1PVoTkDIQNCBoQMCBkQMiBkQMiAkAGhap9EPrx6DYcWa/H2cuwGDzkDIQNCBoSqvQdOerf0tNdQb20/PvX3orYTxRkIGRAyIGRAyIDQYKvwv1bXvqK2E8UZCFWbgQfvt+DQYi2O/CzcpGoz8M7LJ028YL8XbpyLCGRAqNp7YErt96Tx3A2YJI8zEDIgZEDIgJABocFX4aFXyeTz7cJyh5yBUMh9Ip3Sm1529thZm4X5cVGCqBttwnbhkgGVRp9U8txR3IUhPAOjZhFBxkBnL3oPbPEeudzP2m93N1DE5Awkf9Xzps9rTc3UqTOwxZnVV+4M7Cs1U11EILyIRFl/9iBrUxuPnmf9fi3OQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEmjkb08rZlVzOQMiAkAEhA0IGhAwIGRAyIGRAKOyTSO73umft3t2HIUNwBkIGhAwIJa/Oyr12+dfnFTiUYc1e/5j1hN212NMucXMGQmGr8NWbP04dyuqV9aKhdtflda5dXCt6/Nef0/9b2M5e0eZOCAvYSV3F2ecK0JomxxU5HndhyICQASEDQgaEDAhNPYzplv2F+XHWvzmjt0wNKfL1JY8Dz1OQElGvz10YMiBkQMiAkAGh0LMxx0We8aCOjyVq9T2C7lhP6Qb8bfNS8uc5js4zRm4vMqK7MGRAyICQASEDQgaEDAgZEDIg9AcHQZ8M9GJ8ZgAAAABJRU5ErkJggg==", "c4": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwCAYAAACJvfebAAAC4UlEQVR4Xu3dP2sTcRyA8Yt20EUkYLClXTqIFDHiIOLQF+ArcHbs4NyX4Cvo6ODk68gg4tSKiDiIYEjESikuiqiRtFSacHfJ3fO9y1Wfz9g2d797+N2/JEdbSYAr7dXR5+erqUvq3Osn+wf9VsBqCqtjXOcKj0oTDAgZEDIgZEDIgJABIQNCS/D1cxlf0M71h2dQWMDubjt185d30n9el+5u1pr6IUNwF4bCZmCUgxeD3EW1765ErSqEMxBq3AyMMmsmR3EGQgaEDAgZEDIgZEDIgFBl14F7X1+XGtpakn/vPPdyNyZXv/ammntyZyBkQMiAUGXHwCy/Hr6f+NX5J+toE6KXV5QzEDIgZEDIgJABodrPwvSsOy16eUU5AyEDQgaEKjsGdi/dKDm0/M+F512un8qdEe7CkAGhyo6BWQbP3qEhDz7kv37lwTW0/KKcgZABIQNCBoQMCNV+Fq7rLDnrm6zDp19gumPOQCjsOd6yjzKMNi+gTWj1vpd6fdQzzGG7cJkBlY0+rcy6o7gLQ5kzMGp21KGOsWbN8tRj4HhAZY9NdZ1lZ8l6P/Dw5adZL0118e1SakR3YciAkAEhA0IGhMIupKm9WweFFpH1fHLdnIFQY2bgX738z4WTTZ8X/qe4C0MGhAwIGRAyIGRAyICQAaHm3Yk07E5jFmcg1JgZ2JR3V4pyBkIGhAwIGRAyIJR5Ft6//6PQoud9gmjRLt+5ejSEjxvFPoPpbP9OHbozEDIgZEDIgJABIQNCBoQMCBkQMiBkQCjsHenh1qvcoZT91v/Jk0jfrv8stanjb9enehwzd8ICjmU9S1HHcxx5pscVOZ7UgOMVdraL/RufRT5uVVTk9mW/nbWgfyhal6jtizkQ/McMCBkQMiBkQMiAkAGh0DuR0yKv9qnTY4m6/jtRScDxgJd3btLtPjLsHd9jrz+6HbK8ZCsZRUZ0F4YMCBkQMiBkQMiAkAEhA0IGhP4A3WmUNNrgsgYAAAAASUVORK5CYII="};
  var IMGS = {}, ART = {}, loaded = 0, total = 0, readyCbs = [], cache = {};
  var SW = 80, SH = 112;
  function norm(src, smooth) {              /* fit any image into an 80x112 sprite canvas, feet on the bottom */
    var c = document.createElement('canvas'); c.width = SW; c.height = SH;
    var x = c.getContext('2d'); x.imageSmoothingEnabled = !!smooth; if (smooth) x.imageSmoothingQuality = 'high';
    var iw = src.naturalWidth || src.width, ih = src.naturalHeight || src.height;
    var k = Math.min(SW / iw, SH / ih), w = iw * k, h = ih * k;
    x.drawImage(src, Math.round((SW - w) / 2), Math.round(SH - h), Math.round(w), Math.round(h));
    return c;
  }
  Object.keys(PNGS).forEach(function (k) {
    total++; var im = new Image();
    im.onload = function () { if (!ART[k]) IMGS[k] = norm(im, false); if (++loaded === total) readyCbs.forEach(function (f) { f(); }); };
    im.src = PNGS[k];
  });
  function whenReady(f) { if (loaded === total) f(); else readyCbs.push(f); }
  /* Your own artwork: assets/art/v1..v4.png (you) and c1..c4.png (cameos). Replaces the built-in stand-ins when present. */
  ['v1', 'v2', 'v3', 'v4', 'c1', 'c2', 'c3', 'c4'].forEach(function (id) {
    var im = new Image();
    im.onload = function () {
      ART[id] = true; IMGS[id] = norm(im, true); cache = {};
      $$('canvas[data-spr="' + id + '"]').forEach(function (cv) {
        var label = (cv.parentNode.querySelector('span') || {}).textContent || '';
        var img = document.createElement('img'); img.src = im.src; img.alt = label; img.className = 'spr-art';
        cv.parentNode.replaceChild(img, cv);
      });
      if (typeof drawPrev === 'function') drawPrev();
    };
    im.src = 'assets/art/' + id + '.png';
  });
  /* walking = lift each leg in turn (positions are in 80x112 sprite pixels) */
  var LEGS = { idle: [0, 0], walkA: [-6, 0], walkB: [0, -6], jump: [-6, -6] };
  function sprite(id, frame, flip) {
    var key = id + frame + (flip ? 'f' : '');
    if (cache[key]) return cache[key];
    var im = IMGS[id]; if (!im) return null;
    var c = document.createElement('canvas'); c.width = SW; c.height = SH;
    var x = c.getContext('2d'); x.imageSmoothingEnabled = !!ART[id];
    if (flip) { x.translate(SW, 0); x.scale(-1, 1); }
    var d = LEGS[frame] || LEGS.idle, cut = 82;
    x.drawImage(im, 0, 0, SW, cut, 0, 0, SW, cut);
    x.drawImage(im, 0, cut, 40, SH - cut, 0, cut + d[0], 40, SH - cut);
    x.drawImage(im, 40, cut, 40, SH - cut, 40, cut + d[1], 40, SH - cut);
    return (cache[key] = c);
  }

  function T() { return (window.I18N || {})[window.CUR_LANG || 'en'] || {}; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* blocked */ } }

  /* ---------- static sprite canvases (hobby cards) ---------- */
  whenReady(function () {
    $$('canvas[data-spr]').forEach(function (cv) {
      var x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
      x.drawImage(sprite(cv.getAttribute('data-spr'), 'idle', false), 0, 0);
    });
    drawPrev();
  });

  /* ---------- outfit picker + preview ---------- */
  var OUTFITS = ['v1', 'v2', 'v3', 'v4'];
  var outfit = parseInt(load('char'), 10); if (!(outfit >= 0 && outfit < 4)) outfit = 0;
  var prev = $('#plCanvas'), btns = $$('.pl-pick .pl-opt');
  var hover = false, tick = 0;
  function drawPrev() {
    if (!prev) return;
    var x = prev.getContext('2d'); x.clearRect(0, 0, 80, 112);
    var f = hover ? (Math.floor(tick / 6) % 2 ? 'walkA' : 'walkB') : 'idle';
    var s = sprite(OUTFITS[outfit], f, false); if (s) x.drawImage(s, 0, 0);
  }
  function pick(i) {
    outfit = i; save('char', String(i));
    btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    if (prev) prev.setAttribute('aria-label', (btns[i] || {}).textContent || '');
    drawPrev();
    try { document.dispatchEvent(new Event('outfitchange')); } catch (e) { /* old browser */ }
  }
  btns.forEach(function (b, k) { b.addEventListener('click', function () { pick(k); }); });
  if (prev) {
    prev.parentNode.addEventListener('pointerenter', function () { hover = true; });
    prev.parentNode.addEventListener('pointerleave', function () { hover = false; drawPrev(); });
    setInterval(function () { tick++; if (hover) drawPrev(); }, 60);
  }
  document.addEventListener('langchange', function () { pick(outfit); });
  pick(outfit);

  /* ---------- game mode toggle ---------- */
  var stage = $('#gmCanvas');
  var gbtn = $('#gameBtn');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saved = load('game');
  var gameOn = saved ? saved === 'on' : !reduce;
  function setGame(on) {
    gameOn = on; save('game', on ? 'on' : 'off');
    document.body.classList.toggle('game-on', on);
    if (gbtn) gbtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!on) stopGame(); else if (visible && stage) startLoop();
  }
  if (gbtn) gbtn.addEventListener('click', function () { setGame(!gameOn); });

  /* ---------- the game: mission select + boss quiz ---------- */
  var stage = $('#gmCanvas');
  if (!stage) { setGame(gameOn); return; }
  var ctx = stage.getContext('2d'); ctx.setTransform(4, 0, 0, 4, 0, 0); ctx.imageSmoothingEnabled = false;
  var VW = 256, VH = 144;
  var dlg = $('#gmDlg'), dlgT = $('#gmDlgT'), dlgX = $('#gmDlgX'), dlgOk = $('#gmDlgOk'), dlgAlt = $('#gmDlgAlt'), dlgLive = $('#gmLive');
  var overlay = $('#gmOverlay'), startBtn = $('#gmStart'), porL = $('#gmPorL'), porR = $('#gmPorR');
  var hub = $('#gmHub'), quiz = $('#gmQuiz'), elQ = $('#gmQ'), elOpts = $('#gmOpts'), elHp = $('#gmHp'), barHp = $('#barHp');
  var stageBtns = $$('.gm-st'), ofBtns = $$('.gm-of');
  var CAMEOS = [['c1', 'hb_1'], ['c2', 'hb_2'], ['c3', 'hb_3'], ['c4', 'hb_4']];
  var QUIZ = [
    { k: 'gm_q1', o: ['Hitachi eBworx', 'Google', 'Grab', 'Sony'], a: 0, cut: 2 },
    { k: 'gm_q2', o: ['Cobol', 'Rust', 'Java + Spring', 'Swift'], a: 2, cut: 1 },
    { k: 'gm_q3', o: ['Clippy', 'Claude Code', 'Siri', 'Alexa'], a: 1, cut: 3 },
    { k: 'gm_q4', o: ['Elvis', 'Adele', 'Drake', 'HYDE'], a: 3, cut: 0 }
  ];
  var st = { clear: [false, false, false, false], met: [], q: 0, hp: QUIZ.length, inQuiz: false };
  var running = false, raf = 0, visible = false, dialogOpen = false, queue = [], t0 = 0;
  var PORTRAIT = {}; ['v1', 'v2', 'v3', 'v4', 'c1', 'c2', 'c3', 'c4'].forEach(function (id) { PORTRAIT[id] = 'assets/art/' + id + '.png'; });
  function me() { return OUTFITS[outfit]; }
  function unlocked(n) { return n < 3 || (st.clear[0] && st.clear[1] && st.clear[2]); }

  /* ---------- HUD ---------- */
  var elFacts = $('#valFacts'), elCam = $('#valCam'), barF = $('#barFacts'), barC = $('#barCam'), elHint = $('#gmHint'), statPor = $('#gmStatPor');
  function updateHud() {
    var t = T(), n = st.clear.filter(Boolean).length;
    elFacts.textContent = n + ' / 4'; barF.style.width = (n / 4 * 100) + '%';
    elCam.textContent = st.met.length + ' / 4'; barC.style.width = (st.met.length / 4 * 100) + '%';
    elHint.textContent = st.clear[3] ? (t.gm_clear_t || '') : n >= 3 ? (t.gm_hint_gate || '') : (t.gm_hint || '');
    stageBtns.forEach(function (b, i) {
      var lock = !unlocked(i), done = st.clear[i];
      b.classList.toggle('locked', lock); b.classList.toggle('done', done); b.setAttribute('aria-disabled', lock ? 'true' : 'false');
      b.querySelector('.gm-state').textContent = done ? (t.gm_cleared || 'Cleared') : lock ? (t.gm_locked || 'Locked') : (t.gm_go || 'Start');
    });
    ofBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-i') === outfit)); });
    if (statPor) { statPor.onerror = function () { statPor.hidden = true; }; statPor.onload = function () { statPor.hidden = false; }; statPor.src = PORTRAIT[me()]; }
    renderQuiz();
  }
  document.addEventListener('langchange', updateHud); document.addEventListener('outfitchange', updateHud);

  /* ---------- dialogue (visual novel style) ---------- */
  var typer = 0, fullText = '', typing = false;
  function setPor(el, id) {
    if (!id) { el.hidden = true; el.removeAttribute('src'); return; }
    el.onerror = function () { el.hidden = true; }; el.onload = function () { el.hidden = false; };
    el.hidden = false; el.src = PORTRAIT[id];
  }
  function finishTyping() { clearInterval(typer); typing = false; dlgX.textContent = fullText; dlgOk.textContent = (T().gm_ok || 'OK'); }
  function showDlg(a) {
    dialogOpen = true; var title = a[0], text = a[1], goal = a[2], who = a[3] || {};
    dlgT.textContent = title; fullText = text; dlgX.textContent = '';
    dlg.classList.toggle('has-right', !!who.right);
    setPor(porL, who.left === undefined ? me() : who.left); setPor(porR, who.right || null);
    dlgLive.textContent = title + '. ' + text;
    dlgAlt.hidden = !goal; if (goal) dlgAlt.textContent = T().gm_contact || 'Contact';
    dlg.hidden = false; dlgOk.focus(); clearInterval(typer);
    if (reduce) { finishTyping(); return; }
    typing = true; dlgOk.textContent = '▶'; var i = 0;
    typer = setInterval(function () { i += 1; dlgX.textContent = fullText.slice(0, i); if (i >= fullText.length) finishTyping(); }, 22);
  }
  function say(title, text, goal, who) { queue.push([title, text, goal, who]); if (!dialogOpen) showDlg(queue.shift()); }
  function endDlg() { clearInterval(typer); typing = false; dlg.hidden = true; dialogOpen = false; }
  function closeDlg() {
    if (typing) { finishTyping(); return; }
    endDlg();
    if (queue.length) { showDlg(queue.shift()); return; }
    updateHud();
  }
  dlgOk.addEventListener('click', closeDlg);
  dlgAlt.addEventListener('click', function () { endDlg(); queue = []; var c = $('#contact'); if (c) c.scrollIntoView({ behavior: 'smooth' }); });
  dlg.addEventListener('click', function (e) { if (typing && e.target !== dlgOk) finishTyping(); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); endDlg(); queue = []; updateHud(); } });

  /* ---------- stages ---------- */
  function line(k, v) { return k + ': ' + v; }
  function meSay(text) { say('Kim Wei', text, false, { left: me() }); }
  function playStage(n) {
    var t = T();
    if (n === 0) {
      meSay(line(t.pl_class_k, t.pl_class_v + ' · Hitachi eBworx')); meSay(line(t.pl_qd_k, t.pl_qd_v)); meSay(line(t.pl_qa_k, t.pl_qa_v)); meSay(line(t.pl_ql_k, t.pl_ql_v));
    } else if (n === 1) {
      meSay(line(t.pl_weap_k, 'Java, Spring, React Native')); meSay(line(t.pl_items_k, 'Claude Code, Microsoft Copilot, AWS Kiro')); meSay(line(t.pl_lang_k, [t.pl_l_en, t.pl_l_ms, t.pl_l_zh, t.pl_l_ja].join(' · ')));
    } else if (n === 2) {
      meSay(t.gm_h_intro || '');
      CAMEOS.forEach(function (c, i) { if (st.met.indexOf(i) < 0) st.met.push(i); say(t[c[1]] || '', t[c[1] + 'd'] || t.gm_cameo_line || '', false, { left: me(), right: c[0] }); });
    }
    st.clear[n] = true; updateHud();
  }
  function startBoss() {
    var t = T(); st.q = 0; st.hp = QUIZ.length; st.inQuiz = true;
    hub.hidden = true; quiz.hidden = false; renderQuiz();
    meSay(t.gm_boss_in || '');
  }
  function renderQuiz() {
    if (!st.inQuiz) return; var t = T(), q = QUIZ[st.q];
    elQ.textContent = (st.q + 1) + '/' + QUIZ.length + '  ' + (t[q.k] || '');
    elHp.textContent = st.hp + ' / ' + QUIZ.length; barHp.style.width = (st.hp / QUIZ.length * 100) + '%';
    elOpts.innerHTML = '';
    q.o.forEach(function (txt, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gm-opt'; b.textContent = String.fromCharCode(65 + i) + '. ' + txt;
      b.addEventListener('click', function () { answer(i); }); elOpts.appendChild(b);
    });
  }
  function answer(i) {
    if (dialogOpen || !st.inQuiz) return; var t = T(), q = QUIZ[st.q];
    if (i !== q.a) { meSay(t.gm_wrong || ''); return; }
    var c = CAMEOS[q.cut]; if (st.met.indexOf(q.cut) < 0) st.met.push(q.cut);
    st.hp--; st.q++;
    say(t[c[1]] || '', t.gm_hit || '', false, { left: me(), right: c[0] });
    if (st.hp <= 0) {
      st.clear[3] = true; st.inQuiz = false; quiz.hidden = true; hub.hidden = false;
      say('Kim Wei', (t.gm_win || '') + ' ' + (t.gm_clear || '') + ' ' + (t.gm_clear_t || ''), true, { left: me() });
    }
    updateHud();
  }
  stageBtns.forEach(function (b) { b.addEventListener('click', function () {
    if (!running || dialogOpen) return; var n = +b.getAttribute('data-s');
    if (!unlocked(n)) { meSay(T().gm_locked_say || ''); return; }
    if (n === 3) startBoss(); else playStage(n);
  }); });
  $('#gmBack').addEventListener('click', function () { if (dialogOpen) return; st.inQuiz = false; quiz.hidden = true; hub.hidden = false; updateHud(); });
  ofBtns.forEach(function (b) { b.addEventListener('click', function () { pick(+b.getAttribute('data-i')); }); });
  startBtn.addEventListener('click', function () { overlay.hidden = true; running = true; updateHud(); var f = stageBtns[0]; if (f) f.focus(); });

  /* ---------- animated space backdrop ---------- */
  var STARS = []; (function () { var s = 7; for (var i = 0; i < 90; i++) { s = (s * 9301 + 49297) % 233280; var x = s % VW; s = (s * 9301 + 49297) % 233280; STARS.push([x, s % VH, 1 + (i % 3 === 0 ? 1 : 0)]); } })();
  function px(c, x, y, w, h) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
  function disc(cx, cy, r, c) { for (var y = -r; y <= r; y++) { var w = Math.floor(Math.sqrt(r * r - y * y)); px(c, cx - w, cy + y, w * 2 + 1, 1); } }
  function draw() {
    var gr = ctx.createLinearGradient(0, 0, 0, VH); gr.addColorStop(0, '#050a1c'); gr.addColorStop(1, '#16255a'); ctx.fillStyle = gr; ctx.fillRect(0, 0, VW, VH);
    STARS.forEach(function (s, i) { px((t0 + i * 7) % 120 < 4 ? '#fff' : '#8fa8ff', s[0], s[1], s[2], s[2]); });
    disc(226, 118, 30, '#1d3b7a'); disc(222, 114, 23, '#2a56a8'); disc(217, 110, 12, '#3f78c8'); px('#6fb0ff', 209, 98, 9, 1);
    for (var sl = 0; sl < VH; sl += 3) px('rgba(0,0,0,.07)', 0, sl, VW, 1);
  }
  var last = 0, acc = 0;
  function frame(ts) { raf = requestAnimationFrame(frame); if (!last) last = ts; acc += Math.min(100, ts - last); last = ts; while (acc >= 16.67) { acc -= 16.67; t0++; } draw(); }
  function startLoop() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function stopGame() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && gameOn) startLoop(); else stopGame(); }).observe(stage);
  } else { visible = true; if (gameOn) startLoop(); }

  updateHud(); setGame(gameOn);
  window.__game = { st: function () { return st; }, ready: function () { return !dialogOpen; } };
})();
