
# visualizer

My advent day 8 audio visualizer!  
The actual visulizer is made of two layers. The back layer (the green part) is just the highest value for each freq slice across the last 5 frames. (is that even the right word since audio?) The front layer (the red part) is the difference between the current frame and last frame calculated using `((lastFrame - frame) * 8) + canvas.height / 2;` where the frame variables is the current frequency segment of the last and current frame respectively.  
To use, just go the website and put in a song, I used KATAMARI by Femtanyl for testing, click play on the audio dialogue, and profit!  
Not sure I need this but WARNING: FLASHING COLORS AND STUFF  

Made w/ :3 by Elio
