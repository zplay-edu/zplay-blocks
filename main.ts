/**
 * ZPLAY 수업용 블록 (시험용)
 */
//% color="#E67E22" weight=90 icon="\uf015"
//% block="ZPLAY 건축"
namespace zplayBuild {
    /**
     * A. 고른 자리에 속이 빈 네모 집을 지어요.
     */
    //% blockId=zplay_build_house
    //% block="네모 집 짓기 | 벽 $wall | 자리 $at | 크기 $size"
    //% wall.shadow=minecraftBlock
    //% at.shadow=minecraftCreatePosition
    //% size.min=3 size.max=9 size.defl=5
    export function house(wall: number, at: Position, size: number): void {
        const n = Math.max(3, Math.min(9, size)) - 1
        blocks.fill(wall, at, positions.add(at, pos(n, n, n)), FillOperation.Hollow)
    }

    /**
     * B. 고른 자리에 기둥을 세워요.
     */
    //% blockId=zplay_build_pillar
    //% block="기둥 세우기 | 블록 $wall | 자리 $at | 높이 $height"
    //% wall.shadow=minecraftBlock
    //% at.shadow=minecraftCreatePosition
    //% height.min=1 height.max=20 height.defl=5
    export function pillar(wall: number, at: Position, height: number): void {
        const h = Math.max(1, Math.min(20, height)) - 1
        blocks.fill(wall, at, positions.add(at, pos(0, h, 0)), FillOperation.Replace)
    }

    /**
     * C. 고른 자리에 네모난 바닥을 깔아요.
     */
    //% blockId=zplay_build_floor
    //% block="바닥 깔기 | 블록 $wall | 자리 $at | 크기 $size"
    //% wall.shadow=minecraftBlock
    //% at.shadow=minecraftCreatePosition
    //% size.min=1 size.max=20 size.defl=5
    export function floor(wall: number, at: Position, size: number): void {
        const n = Math.max(1, Math.min(20, size)) - 1
        blocks.fill(wall, at, positions.add(at, pos(n, 0, n)), FillOperation.Replace)
    }
}
