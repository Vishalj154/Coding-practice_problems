class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numsRows==1 or numRows>=len(s):
            return s
        rows=[""]*numRows
        currentrow=0
        direction =1
        for char in s:
            rows[currentrow]+=char

            if currentrow==0:
                direction=1
            elif currentrow==numRows-1:
                direction = -1
                
                currentrow+=direction

        return "".join(rows)