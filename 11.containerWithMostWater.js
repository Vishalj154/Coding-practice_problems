class containerWithMostWater {
    public int maxArea(int[] height) {
        if (height.length<2){
            return 0;
        }
        int max=0,index=0;
        for(int i=0;i<height.length;i++){
            if (height[i]>max){
                max=height[i];
                index=i+1;
            }

        } 
        int maxarea=0;
        for(int i=0;i<height.length;i++){
            int area=(max-(max-height[i]))*((i+1)-index);
            if(area>maxarea){
                maxarea=area;
            }

        } 
        return maxarea;
    }
}